# Şifreli haftalık paketler

Her dosya bir haftanın sorularını ve çözümlerini **şifreli** olarak taşır (`<yıl>-H<hafta>.paket`).
Depo herkese açık olsa da içerik, GitHub Secrets'taki `PAKET_ANAHTARI` olmadan okunamaz.

- Paket hazırlama: `node araclar/paket.js paketle tarif.json` (yalnızca açık anahtar gerekir)
- Yayın: `.github/workflows/haftanin-sorulari.yml` her pazar 19:43'te `node araclar/paket.js yayinla` çalıştırır.
- Ayrıntı: `araclar/paket.js` dosyasının başındaki açıklama.
