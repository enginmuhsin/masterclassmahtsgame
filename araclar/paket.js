#!/usr/bin/env node
/* =====================================================================
   HAFTANIN SORULARI — şifreli haftalık paketler (Node, bağımlılıksız)

   Amaç: Gelecek haftaların soruları ve çözümleri önceden hazırlanır, ŞİFRELİ olarak
   paketler/<hafta>.paket dosyasına yazılır. Depo herkese açık olduğu halde kimse okuyamaz.
   GitHub Actions (.github/workflows/haftanin-sorulari.yml) her pazar 19:43'te (yedek: pazartesi
   07:17) "yayinla" komutunu çalıştırır; zamanı gelen soruları ve çözümleri veri dosyasına yazar.
   Claude'un kotası bitse bile paket olduğu sürece site güncellenir.

   Şifreleme: her pakete rastgele AES-256-GCM anahtarı; o anahtar RSA-OAEP (SHA-256) ile
   araclar/paket-acik-anahtar.pem açık anahtarıyla şifrelenir. Gizli anahtar yalnızca GitHub
   deposunun Secrets bölümünde PAKET_ANAHTARI adıyla durur. Paket yazmak için gizli anahtar
   GEREKMEZ (açık anahtar yeter); açmak için gerekir.

   Komutlar
     node araclar/paket.js paketle tarif.json
         tarif.json: { "hafta": "2026-H50",
                       "sorular": "yeni.json",            // isteğe bağlı: o haftanın iki sorusu (ekle biçimi)
                       "cozumler": [ { "id", "cevap", "html": "cozum.html", "adimlar": "adimlar.json" } ] }
         Yollar tarif.json'a göredir. Araç, veri dosyasının geçici bir kopyasında ekle → cozum → svg
         adımlarını çalıştırır (cevaplar kayıtlı cevapla denetlenir), sonucu şifreleyip
         paketler/<hafta>.paket olarak yazar. Gerçek veri dosyasına DOKUNMAZ.
     node araclar/paket.js liste
         Hangi haftaların paketi var (şifreli içerik açılmadan).
     node araclar/paket.js yayinla [--bugun YYYY-AA-GG] [--kuru]
         PAKET_ANAHTARI ortam değişkenindeki gizli anahtarla paketleri açar.
         • Soru: başlangıcından bir gün önce (pazar) ya da sonra yayımlanır.
         • Çözüm: cozumTarihi geldiğinde yayımlanır.
         Sonra kontrol çalışır, değişiklik varsa docs/sw.js SURUM bir artar.
         Bugüne kadar çözümü yayımlanmamış soru ya da gelecek pazartesinin soruları eksikse
         (paketler/tatil.json'daki aralıklara düşen pazartesiler hariç)
         çıkış kodu 1 olur (GitHub depo sahibine e-posta gönderir).
     node araclar/paket.js anahtar <gizli-anahtar-dosyası>
         Yeni anahtar çifti üretir (bir kez yapılır). Açık anahtar depoya, gizli anahtar dosyaya.
   ===================================================================== */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto"), os = require("os"), { execFileSync } = require("child_process");
const KOK = path.join(__dirname, ".."), DOCS = path.join(KOK, "docs"), VERI = path.join(DOCS, "assets/js/haftanin-sorulari.js");
const PAKETLER = path.join(KOK, "paketler"), ACIK = path.join(__dirname, "paket-acik-anahtar.pem"), ARAC = path.join(__dirname, "haftanin-sorulari.js");
const ONEK = "MC.haftaninSorulari = ";

const oku = (f) => { const s = fs.readFileSync(f, "utf8"), i = s.indexOf(ONEK); return { bas: s.slice(0, i + ONEK.length), veri: JSON.parse(s.slice(i + ONEK.length, s.lastIndexOf(";"))) }; };
const yaz = (f, d) => fs.writeFileSync(f, d.bas + JSON.stringify(d.veri, null, 1) + ";\n");
const gunEkle = (t, n) => { const d = new Date(t + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const istanbulBugun = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());

function sifrele(nesne) {
  const k = crypto.randomBytes(32), iv = crypto.randomBytes(12), c = crypto.createCipheriv("aes-256-gcm", k, iv);
  const veri = Buffer.concat([c.update(JSON.stringify(nesne), "utf8"), c.final()]);
  const ek = crypto.publicEncrypt({ key: fs.readFileSync(ACIK), padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" }, k);
  return JSON.stringify({ surum: 1, anahtar: ek.toString("base64"), iv: iv.toString("base64"), etiket: c.getAuthTag().toString("base64"), veri: veri.toString("base64") }) + "\n";
}
function coz(metin, gizli) {
  const p = JSON.parse(metin);
  const k = crypto.privateDecrypt({ key: gizli, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" }, Buffer.from(p.anahtar, "base64"));
  const d = crypto.createDecipheriv("aes-256-gcm", k, Buffer.from(p.iv, "base64")); d.setAuthTag(Buffer.from(p.etiket, "base64"));
  return JSON.parse(Buffer.concat([d.update(Buffer.from(p.veri, "base64")), d.final()]).toString("utf8"));
}

function paketle(tarifYolu) {
  const t = JSON.parse(fs.readFileSync(tarifYolu, "utf8")), dz = path.dirname(path.resolve(tarifYolu)), y = (f) => path.resolve(dz, f);
  if (!/^\d{4}-H\d{2}$/.test(t.hafta || "")) throw new Error('tarif.hafta "2026-H50" biçiminde olmalı');
  const gecici = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "paket-")), "veri.js");
  fs.copyFileSync(VERI, gecici);
  const calis = (...a) => execFileSync("node", [ARAC, ...a], { env: { ...process.env, HS_DOSYA: gecici }, stdio: ["ignore", "inherit", "inherit"] });
  let soruIdler = [];
  if (t.sorular) { const s = JSON.parse(fs.readFileSync(y(t.sorular), "utf8")); soruIdler = (Array.isArray(s) ? s : [s]).map((q) => q.id); calis("ekle", y(t.sorular)); }
  for (const c of t.cozumler || []) calis("cozum", c.id, String(c.cevap), y(c.html), ...(c.adimlar ? [y(c.adimlar)] : []));
  calis("svg"); calis("kontrol");
  const v = oku(gecici).veri.sorular, bul = (id) => { const q = v.find((x) => x.id === id); if (!q) throw new Error(`${id} bulunamadı`); return q; };
  const paket = {
    hafta: t.hafta,
    sorular: soruIdler.map((id) => { const { cozum, cevapAcik, adimlar, ...q } = bul(id); return { ...q, cozum: null, cevapAcik: null }; }),
    cozumler: (t.cozumler || []).map((c) => { const q = bul(c.id); return { id: q.id, cevapAcik: q.cevapAcik, cozum: q.cozum, ...(q.adimlar ? { adimlar: q.adimlar } : {}) }; }),
  };
  fs.mkdirSync(PAKETLER, { recursive: true });
  const hedef = path.join(PAKETLER, `${t.hafta}.paket`);
  fs.writeFileSync(hedef, sifrele(paket));
  console.log(`Paket yazıldı: ${path.relative(KOK, hedef)} (${paket.sorular.length} soru, ${paket.cozumler.length} çözüm)`);
}

function yayinla(bugun, kuru) {
  const gizli = process.env.PAKET_ANAHTARI;
  if (!gizli) throw new Error("PAKET_ANAHTARI ortam değişkeni yok (GitHub: Settings → Secrets and variables → Actions)");
  const d = oku(VERI), olay = [];
  const paketler = fs.existsSync(PAKETLER) ? fs.readdirSync(PAKETLER).filter((f) => f.endsWith(".paket")).sort() : [];
  for (const f of paketler) {
    const p = coz(fs.readFileSync(path.join(PAKETLER, f), "utf8"), gizli);
    for (const q of p.sorular || []) {
      if (d.veri.sorular.some((x) => x.id === q.id)) continue;
      if (gunEkle(q.baslangic, -1) <= bugun) { d.veri.sorular.push(q); olay.push(`soru eklendi: ${q.id}`); }
    }
    for (const c of p.cozumler || []) {
      const q = d.veri.sorular.find((x) => x.id === c.id);
      if (!q || q.cozum || q.cozumTarihi > bugun) continue;
      Object.assign(q, c); olay.push(`çözüm yayımlandı: ${c.id}`);
    }
  }
  d.veri.sorular.sort((x, y) => (x.baslangic < y.baslangic ? 1 : x.baslangic > y.baslangic ? -1 : 0));
  const sorun = [];
  for (const q of d.veri.sorular) if (!q.cozum && q.cozumTarihi <= bugun && q.tur) sorun.push(`${q.id}: çözüm tarihi geldi (${q.cozumTarihi}) ama pakette çözüm yok`);
  const yarin = gunEkle(bugun, 1), dow = new Date(yarin + "T12:00:00Z").getUTCDay(), pzt = gunEkle(yarin, -((dow + 6) % 7));
  const tatilDosya = path.join(PAKETLER, "tatil.json"), tatil = fs.existsSync(tatilDosya) ? JSON.parse(fs.readFileSync(tatilDosya, "utf8")) : [];
  const tatilde = tatil.find((t) => t.baslangic <= pzt && pzt <= t.bitis);
  if (tatilde) console.log(`${pzt} haftası tatilde (${tatilde.ad || "tatil"}, ${tatilde.baslangic} – ${tatilde.bitis}): yeni soru beklenmiyor.`);
  else if (!d.veri.sorular.some((q) => q.baslangic === pzt)) sorun.push(`${pzt} pazartesi başlayan soru yok: o haftanın paketi eksik`);
  console.log(olay.length ? olay.join("\n") : "Yayımlanacak yeni bir şey yok.");
  if (olay.length && !kuru) {
    yaz(VERI, d);
    execFileSync("node", [ARAC, "kontrol"], { stdio: "inherit" });
    const sw = path.join(DOCS, "sw.js"), s = fs.readFileSync(sw, "utf8");
    fs.writeFileSync(sw, s.replace(/const SURUM = "mc-v(\d+)";/, (_, n) => `const SURUM = "mc-v${+n + 1}";`));
  }
  const tampon = paketler.map((f) => f.replace(".paket", "")).filter((h) => h > d.veri.sorular[0].hafta);
  console.log(`Tamponda bekleyen hafta: ${tampon.length} (${tampon.join(", ") || "yok"})`);
  if (sorun.length) { console.error("SORUN:\n- " + sorun.join("\n- ")); process.exitCode = 1; }
}

const [kmt, ...a] = process.argv.slice(2);
try {
  if (kmt === "paketle") paketle(a[0]);
  else if (kmt === "yayinla") { const i = a.indexOf("--bugun"); yayinla(i >= 0 ? a[i + 1] : istanbulBugun(), a.includes("--kuru")); }
  else if (kmt === "liste") console.log((fs.existsSync(PAKETLER) ? fs.readdirSync(PAKETLER) : []).filter((f) => f.endsWith(".paket")).join("\n") || "Paket yok.");
  else if (kmt === "anahtar") {
    if (!a[0]) throw new Error("gizli anahtar dosyasının yolunu ver (depo DIŞINDA)");
    const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 4096, publicKeyEncoding: { type: "spki", format: "pem" }, privateKeyEncoding: { type: "pkcs8", format: "pem" } });
    fs.writeFileSync(ACIK, publicKey); fs.writeFileSync(a[0], privateKey, { mode: 0o600 });
    console.log(`Açık anahtar: ${path.relative(KOK, ACIK)} · gizli anahtar: ${a[0]} (GitHub Secrets → PAKET_ANAHTARI)`);
  } else console.log(fs.readFileSync(__filename, "utf8").split("\n").slice(1, 33).join("\n"));
} catch (e) { console.error(e.message); process.exit(1); }
