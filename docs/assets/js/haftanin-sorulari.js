/* =====================================================================
   HAFTANIN SORULARI — soru bankası (en yeni en üstte)
   Her hafta pazartesi bir matematik ve bir geometri sorusu yayımlanır; çözüm pazar akşamı
   "cozum" ve "cevapAcik" alanlarına yazılır. Eski sorular silinmez: bu dosya aynı zamanda
   ileride yeniden kullanılacak soru bankasıdır.
   · matematik: cevapOzet = SHA-256("<id>|<cevap>") — cevap kodda açık durmaz.
   · geometri : Soru Masası biçiminde şekil (sekil.nesne); svg alanı araclar/haftanin-sorulari.js ile üretilir.
   Düzenleme ve kontrol için: node araclar/haftanin-sorulari.js kontrol
   ===================================================================== */
"use strict";
window.MC = window.MC || {};
MC.haftaninSorulari = {
 "aciklama": "Haftanın Soruları ve soru bankası. En yeni soru en üstte. cozum alanı pazar akşamı doldurulur.",
 "sorular": [
  {
   "id": "2026-H52-mat",
   "hafta": "2026-H52",
   "tur": "matematik",
   "baslik": "Karekökün tam kısmı",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Cebir",
    "Taban fonksiyonu"
   ],
   "zorluk": 2,
   "baslangic": "2026-12-21",
   "cozumTarihi": "2026-12-27",
   "metin": "Bir x gerçel sayısı için ⌊x⌋, x'ten büyük olmayan en büyük tam sayıyı göstersin. (Örneğin ⌊√10⌋ = 3 ve ⌊√16⌋ = 4.) Buna göre<br>⌊√1⌋ + ⌊√2⌋ + ⌊√3⌋ + … + ⌊√2027⌋<br>toplamı kaçtır?",
   "ipuclari": [
    "Toplamdaki terimler çok sayıda ama alabildikleri değerler az. ⌊√n⌋ = k olan n'ler hangi aralıktadır?",
    "⌊√n⌋ = k ⇔ k<sup>2</sup> ≤ n ≤ (k + 1)<sup>2</sup> − 1. Bu aralıkta 2k + 1 tane n vardır. 2027'ye kadar hangi k'ler tam aralık oluşturur? 44<sup>2</sup> ve 45<sup>2</sup> kaçtır?",
    "k = 1, …, 44 için katkı k(2k + 1); k = 45 için yalnızca 2025, 2026, 2027 kalır. 1<sup>2</sup> + 2<sup>2</sup> + … + m<sup>2</sup> = m(m + 1)(2m + 1)/6 formülünü kullan."
   ],
   "birim": "",
   "esin": "TÜBİTAK Ortaokul 1. aşama cebir tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cevapOzet": "a7d64abeee2930da73f8fbf4c6bb62715a8c0eb485e0ee6bd8be98d92b28b520",
   "cozum": null,
   "cevapAcik": null
  },
  {
   "id": "2026-H52-geo",
   "hafta": "2026-H52",
   "tur": "geometri",
   "baslik": "Dik kesişen açıortay ve kenarortay",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Geometri",
    "Benzerlik",
    "Oran"
   ],
   "zorluk": 2,
   "baslangic": "2026-12-21",
   "cozumTarihi": "2026-12-27",
   "metin": "ABC üçgeninde [AD], A açısının açıortayı (D ∈ [BC]) ve [BE], B köşesinden çizilen kenarortay (E, [AC]'nin orta noktası) olsun. AD ∩ BE = {F} ve AD ⟂ BE olduğuna göre |AF| / |FD| oranı kaçtır?",
   "ipuclari": [
    "ABE üçgenine bak: A'dan çıkan AF hem açıortay hem de BE'ye dik. Bu üçgen hakkında ne söyleyebilirsin? |AC| ile |AB| arasında nasıl bir ilişki çıkar?",
    "|AE| = |AB|, yani |AC| = 2|AB|. Açıortay teoremi |BD| / |DC| oranını verir. Şimdi F'nin [AD]'yi hangi oranda böldüğünü bulmak için bir paralel çiz.",
    "E'den BC'ye paralel çiz; AD'yi K noktasında kessin. ADC üçgeninde K nerededir ve |EK| kaçtır? Sonra F'de birleşen FKE ve FDB üçgenlerini karşılaştır."
   ],
   "cevapMetin": "3",
   "birim": "",
   "esin": "TÜBİTAK Ortaokul 1. aşama geometri (benzerlik, oran) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "sekil": {
    "nesne": [
     {
      "id": "A",
      "tur": "nokta",
      "ad": "A",
      "x": 330,
      "y": 130
     },
     {
      "id": "B",
      "tur": "nokta",
      "ad": "B",
      "x": 241.07,
      "y": 374.32
     },
     {
      "id": "C",
      "tur": "nokta",
      "ad": "C",
      "x": 780.33,
      "y": 390
     },
     {
      "id": "D",
      "tur": "nokta",
      "ad": "D",
      "x": 420.83,
      "y": 379.55
     },
     {
      "id": "E",
      "tur": "nokta",
      "ad": "E",
      "x": 555.17,
      "y": 260
     },
     {
      "id": "F",
      "tur": "nokta",
      "ad": "F",
      "x": 398.12,
      "y": 317.16,
      "etiket": [
       1,
       -0.6
      ]
     },
     {
      "id": "AB",
      "tur": "parca",
      "p": "A",
      "q": "B"
     },
     {
      "id": "BC",
      "tur": "parca",
      "p": "B",
      "q": "C"
     },
     {
      "id": "AC",
      "tur": "parca",
      "p": "A",
      "q": "C"
     },
     {
      "id": "AD",
      "tur": "parca",
      "p": "A",
      "q": "D"
     },
     {
      "id": "BE",
      "tur": "parca",
      "p": "B",
      "q": "E"
     },
     {
      "id": "yBAD",
      "tur": "yay",
      "a": "B",
      "v": "A",
      "c": "D",
      "n": 1
     },
     {
      "id": "yDAC",
      "tur": "yay",
      "a": "D",
      "v": "A",
      "c": "C",
      "n": 1
     },
     {
      "id": "aAFE",
      "tur": "aci",
      "a": "A",
      "v": "F",
      "c": "E",
      "metin": "90"
     },
     {
      "id": "cAE",
      "tur": "centik",
      "a": "A",
      "b": "E",
      "n": 2
     },
     {
      "id": "cEC",
      "tur": "centik",
      "a": "E",
      "b": "C",
      "n": 2
     }
    ],
    "olcek": null,
    "uyduruldu": true
   },
   "svg": {
    "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"330\" y1=\"130\" x2=\"241.07\" y2=\"374.32\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"241.07\" y1=\"374.32\" x2=\"780.3299999999999\" y2=\"390\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"330\" y1=\"130\" x2=\"780.33\" y2=\"390\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"330\" y1=\"130\" x2=\"420.83\" y2=\"379.55\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"241.07\" y1=\"374.32\" x2=\"555.17\" y2=\"260\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"446.2189204447518\" y1=\"186.70574764061192\" x2=\"433.75490754624275\" y2=\"200.2942862841085\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"451.4150924537572\" y1=\"189.7057137158915\" x2=\"438.95107955524816\" y2=\"203.29425235938808\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"671.3840799506384\" y1=\"316.7058175259783\" x2=\"658.9198057335891\" y2=\"330.2941164718436\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"676.5801942664109\" y1=\"319.7058835281564\" x2=\"664.1159200493616\" y2=\"333.2941824740217\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M321.7911259393805 152.55248072068542 A24 24 0 0 0 338.2085814389414 152.55258722985607\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M338.2085814389414 152.55258722985607 A24 24 0 0 0 350.78457265243827 142.00006415214165\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M392.6477251660145 302.124900793765 L407.68285402901006 296.6527074425467 L413.1551288629956 311.68780664878176\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><circle cx=\"330\" cy=\"130\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"318.57400468048706\" y=\"113.58517039508273\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"241.07\" cy=\"374.32\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"221.9599747775718\" y=\"380.21974033311284\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"780.33\" cy=\"390\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"799.7331883174014\" y=\"394.849359042127\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"420.83\" cy=\"379.55\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"412.3160630118294\" y=\"397.6473168442579\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"555.17\" cy=\"260\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"573.1959292554817\" y=\"251.33594353224962\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"398.12\" cy=\"317.16\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"415.26985851425087\" y=\"306.8700848914495\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
    "kutu": {
     "x": 171.07,
     "y": 60,
     "w": 679.26,
     "h": 400
    }
   },
   "cozum": null,
   "cevapAcik": null
  },
  {
   "id": "2026-H51-mat",
   "hafta": "2026-H51",
   "tur": "matematik",
   "baslik": "Bölenlerin çarpımı",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Sayılar",
    "Bölenler"
   ],
   "zorluk": 2,
   "baslangic": "2026-12-14",
   "cozumTarihi": "2026-12-20",
   "metin": "n bir pozitif tam sayı olmak üzere n'nin bütün pozitif bölenlerinin çarpımı 2<sup>30</sup> · 3<sup>15</sup> olsun. Buna göre n kaçtır? (Örneğin 12'nin bölenleri 1, 2, 3, 4, 6, 12'dir ve bunların çarpımı 1728 = 12<sup>3</sup> olur.)",
   "ipuclari": [
    "Bölenler çarpımında yalnızca 2 ve 3 asal çarpanları var. n'nin başka bir asal böleni olabilir mi? n = 2<sup>a</sup> · 3<sup>b</sup> diyelim.",
    "Bölenleri ikişer ikişer eşle: k ile n/k. Her çiftin çarpımı n'dir. Örnekteki 12 için 1728 = 12<sup>3</sup> nereden geliyor? Bölen sayısı d ise bölenlerin çarpımı n<sup>d/2</sup> olur.",
    "d = (a + 1)(b + 1) ve n<sup>d/2</sup> = 2<sup>a·d/2</sup> · 3<sup>b·d/2</sup>. Üsleri karşılaştır: a·d = 60 ve b·d = 30. Buradan a ile b arasındaki ilişkiyi bul ve b'yi dene."
   ],
   "birim": "",
   "esin": "TÜBİTAK Ortaokul 1. aşama sayılar tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cevapOzet": "eb5ad4e80eed77069f0122b8afea321704fa139730cbbe9668bc7ed1c10d3fa5",
   "cozum": "<p><b>1. n'nin biçimi.</b> n'nin her asal böleni, n'nin bir böleni olarak çarpımda görünür. Çarpımda yalnızca 2 ve 3 olduğundan n = 2<sup>a</sup> · 3<sup>b</sup> (a, b ≥ 0) olmalı. Bölen sayısı d = (a + 1)(b + 1).</p>\n<p><b>2. Eşleme.</b> Her k böleni n/k bölenine eşlenir ve k · (n/k) = n. Bölenler bu yolla d/2 çifte ayrılır (n tam kare ise √n kendisiyle eşleşir, sonuç değişmez). Öyleyse bölenlerin çarpımı <b>n<sup>d/2</sup></b> olur.</p>\n<p><b>3. Üsler.</b> n<sup>d/2</sup> = 2<sup>a·d/2</sup> · 3<sup>b·d/2</sup> = 2<sup>30</sup> · 3<sup>15</sup> olduğundan a·d = 60 ve b·d = 30. Bölersek <b>a = 2b</b>. Bunu yerine koyunca b · (2b + 1)(b + 1) = 30. b = 1 için 6, b = 2 için 2 · 5 · 3 = 30, b = 3 için 84; sol taraf b ile arttığından tek çözüm <b>b = 2</b>, a = 4.</p>\n<p><b>4. Sonuç.</b> n = 2<sup>4</sup> · 3<sup>2</sup> = <b>144</b>. (Kontrol: d(144) = 15 ve 144<sup>15/2</sup> = 12<sup>15</sup> = 2<sup>30</sup> · 3<sup>15</sup>.)</p>\n<p><i>Bir adım ileri:</i> Bölenlerinin çarpımı n<sup>3</sup>'e eşit olan bir n sayısının kaç böleni vardır? 1 ile 100 arasında böyle kaç n vardır? (İpucu: d = 6 olmalı; n = p<sup>5</sup> ya da p<sup>2</sup>q biçimindedir. Cevap: 16.)</p>",
   "cevapAcik": "144"
  },
  {
   "id": "2026-H51-geo",
   "hafta": "2026-H51",
   "tur": "geometri",
   "baslik": "Karede 135° gören nokta",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Geometri",
    "Uzunluk",
    "Döndürme"
   ],
   "zorluk": 2,
   "baslangic": "2026-12-14",
   "cozumTarihi": "2026-12-20",
   "metin": "ABCD bir kare ve P, karenin iç bölgesinde bir nokta olmak üzere |PA| = 3, |PB| = 6 ve s(APB) = 135° olsun. Buna göre |PC| = x kaç birimdir?",
   "ipuclari": [
    "Verilen üç bilgi (PA, PB ve aradaki açı) APB üçgeninde toplanmış; istenen PC ise başka bir yerde. Bu üçgeni, [BA] kenarı [BC] kenarının üzerine gelecek biçimde taşımayı düşün.",
    "APB üçgenini B etrafında 90° döndür: A noktası C'ye, P noktası yeni bir P' noktasına gider. |BP'|, |P'C| ve s(BP'C) kaçtır? PBP' nasıl bir üçgendir?",
    "PBP' ikizkenar dik üçgendir: |PP'| = 6√2 ve s(BP'P) = 45°. Öyleyse s(PP'C) = 135° − 45° = 90°. PP'C dik üçgeninde Pisagor teoremini kullan."
   ],
   "cevapMetin": "9",
   "birim": "",
   "esin": "TÜBİTAK Ortaokul 1. aşama geometri (uzunluk, döndürme) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "sekil": {
    "nesne": [
     {
      "id": "A",
      "tur": "nokta",
      "ad": "A",
      "x": 250,
      "y": 600
     },
     {
      "id": "B",
      "tur": "nokta",
      "ad": "B",
      "x": 669.69,
      "y": 600
     },
     {
      "id": "C",
      "tur": "nokta",
      "ad": "C",
      "x": 669.69,
      "y": 180.31
     },
     {
      "id": "D",
      "tur": "nokta",
      "ad": "D",
      "x": 250,
      "y": 180.31
     },
     {
      "id": "P",
      "tur": "nokta",
      "ad": "P",
      "x": 379.43,
      "y": 524.18
     },
     {
      "id": "AB",
      "tur": "parca",
      "p": "A",
      "q": "B"
     },
     {
      "id": "BC",
      "tur": "parca",
      "p": "B",
      "q": "C"
     },
     {
      "id": "CD",
      "tur": "parca",
      "p": "C",
      "q": "D"
     },
     {
      "id": "DA",
      "tur": "parca",
      "p": "D",
      "q": "A"
     },
     {
      "id": "PA",
      "tur": "parca",
      "p": "P",
      "q": "A"
     },
     {
      "id": "PB",
      "tur": "parca",
      "p": "P",
      "q": "B"
     },
     {
      "id": "PC",
      "tur": "parca",
      "p": "P",
      "q": "C"
     },
     {
      "id": "aAPB",
      "tur": "aci",
      "a": "A",
      "v": "P",
      "c": "B",
      "metin": "135"
     },
     {
      "id": "uPA",
      "tur": "uz",
      "a": "P",
      "b": "A",
      "metin": "3"
     },
     {
      "id": "uPB",
      "tur": "uz",
      "a": "P",
      "b": "B",
      "metin": "6"
     },
     {
      "id": "uPC",
      "tur": "uz",
      "a": "P",
      "b": "C",
      "metin": "x"
     }
    ],
    "olcek": null,
    "uyduruldu": true
   },
   "svg": {
    "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"250\" y1=\"600\" x2=\"669.69\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"600\" x2=\"669.69\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"180.31\" x2=\"250\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"180.31\" x2=\"250\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"250\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"669.69\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"669.69\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M357.4272898356757 537.0691716345442 A25.5 25.5 0 0 0 404.1021630511639 530.6247164698519\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"384.9693324028765\" y=\"564.2993942692364\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">135°</text><text x=\"324.824154223172\" y=\"579.3470275798621\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><text x=\"519.5053204158024\" y=\"581.4407161185599\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">6</text><text x=\"539.8432075465682\" y=\"365.1455258454267\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><circle cx=\"250\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"235.4613309916775\" y=\"613.73415827295\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"669.69\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"685.2299883347397\" y=\"612.5900263127667\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"669.69\" cy=\"180.31\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"683.5006285539744\" y=\"165.84395220026732\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"250\" cy=\"180.31\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"237.3297897233617\" y=\"164.83531837013217\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"379.43\" cy=\"524.18\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"369.1400848914495\" y=\"541.3298585142509\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text>",
    "kutu": {
     "x": 180,
     "y": 110.31,
     "w": 559.69,
     "h": 559.69
    }
   },
   "cozum": "<p><b>1. Neden döndürme?</b> Bilinenler (|PA| = 3, |PB| = 6, s(APB) = 135°) APB üçgeninde, istenen |PC| ise ayrı bir yerde. Karede |BA| = |BC| ve s(ABC) = 90° olduğundan APB üçgenini <b>B etrafında 90° döndürürsek</b> [BA], [BC]'nin üzerine gelir.</p>\n<p><b>2. Ek çizim.</b> Döndürmede A → C ve P → P' olsun. Döndürme uzunlukları ve açıları korur: |BP'| = |BP| = 6, |P'C| = |PA| = 3, s(BP'C) = s(BPA) = 135° ve s(PBP') = 90°.</p>\n<p><b>3. İkizkenar dik üçgen.</b> PBP' üçgeninde |BP| = |BP'| = 6 ve aradaki açı 90°: <b>|PP'| = 6√2</b> ve s(BP'P) = 45°.</p>\n<p><b>4. Dik açı.</b> s(PP'C) = s(BP'C) − s(BP'P) = 135° − 45° = <b>90°</b>.</p>\n<p><b>5. Pisagor.</b> PP'C dik üçgeninde x<sup>2</sup> = (6√2)<sup>2</sup> + 3<sup>2</sup> = 72 + 9 = 81, yani <b>x = 9</b>.</p>\n<p><i>Bir adım ileri:</i> Tersini dene: karenin içindeki bir P noktası için |PA| = 1, |PB| = 2 ve |PC| = 3 ise s(APB) kaç derecedir? (Aynı döndürme, bu kez PP'C üçgeninde 1<sup>2</sup> + 8 = 9 eşitliğini fark ettirir. Cevap: 135°.)</p>",
   "cevapAcik": "9",
   "adimlar": [
    {
     "baslik": "Ek çizim: B etrafında 90° döndür",
     "metin": "<p>Bilinenler APB üçgeninde toplanmış. Bu üçgeni <b>B etrafında 90° döndürelim</b>: A → C, P → P'. Döndürme uzunlukları ve açıları korur: |BP'| = 6, |P'C| = 3, s(BP'C) = 135°.</p>",
     "ekle": [
      {
       "id": "Q",
       "tur": "nokta",
       "ad": "P'",
       "turet": "dondur",
       "m": "B",
       "a": "P",
       "derece": 270
      },
      {
       "id": "BQ",
       "tur": "parca",
       "p": "B",
       "q": "Q",
       "kesik": true
      },
      {
       "id": "QC",
       "tur": "parca",
       "p": "Q",
       "q": "C",
       "kesik": true
      },
      {
       "id": "uQC",
       "tur": "uz",
       "a": "Q",
       "b": "C",
       "metin": "3"
      },
      {
       "id": "uBQ",
       "tur": "uz",
       "a": "B",
       "b": "Q",
       "metin": "6"
      },
      {
       "id": "aBQC",
       "tur": "aci",
       "a": "B",
       "v": "Q",
       "c": "C",
       "metin": "135"
      }
     ],
     "vurgu": [
      "BQ",
      "QC"
     ],
     "bolge": [
      [
       "A",
       "P",
       "B"
      ],
      [
       "C",
       "Q",
       "B"
      ]
     ],
     "gizle": [
      "uPC"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"250,600 379.43,524.18 669.69,600\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"669.69,180.31 745.5100000000001,309.73999999999995 669.69,600\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"250\" y1=\"600\" x2=\"669.69\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"600\" x2=\"669.69\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"180.31\" x2=\"250\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"180.31\" x2=\"250\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"250\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"669.69\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"669.69\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"600\" x2=\"745.5100000000001\" y2=\"309.73999999999995\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"745.5100000000001\" y1=\"309.73999999999995\" x2=\"669.69\" y2=\"180.31\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M357.4272898356757 537.0691716345442 A25.5 25.5 0 0 0 404.1021630511639 530.6247164698519\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"384.9693324028765\" y=\"564.2993942692364\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">135°</text><text x=\"324.824154223172\" y=\"579.3470275798621\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><text x=\"519.5053204158024\" y=\"581.4407161185599\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">6</text><text x=\"724.8570275798623\" y=\"234.91584577682798\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><text x=\"726.9507161185601\" y=\"459.9246795841977\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">6</text><path d=\"M737.9279806237035 338.76607417783987 A30 30 0 0 1 730.3462686652421 283.8544586302067\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"700.9328952564041\" y=\"315.89481378097383\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">135°</text><circle cx=\"250\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"235.4613309916775\" y=\"613.73415827295\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"669.69\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"685.2299883347397\" y=\"612.5900263127667\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"669.69\" cy=\"180.31\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"683.5006285539744\" y=\"165.84395220026732\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"250\" cy=\"180.31\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"237.3297897233617\" y=\"164.83531837013217\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"379.43\" cy=\"524.18\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"369.1400848914495\" y=\"541.3298585142509\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text><circle cx=\"745.5100000000001\" cy=\"309.73999999999995\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"764.3556374797154\" y=\"303.0435869315618\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P&#39;</text>",
      "kutu": {
       "x": 180,
       "y": 110.31,
       "w": 635.5100000000001,
       "h": 559.69
      }
     }
    },
    {
     "baslik": "İkizkenar dik PBP'",
     "metin": "<p>s(PBP') = 90° ve |BP| = |BP'| = 6: PBP' <b>ikizkenar dik üçgendir</b>. |PP'| = 6√2 ve s(BP'P) = 45°.</p>",
     "ekle": [
      {
       "id": "PQ",
       "tur": "parca",
       "p": "P",
       "q": "Q",
       "kesik": true
      },
      {
       "id": "aPBQ",
       "tur": "aci",
       "a": "P",
       "v": "B",
       "c": "Q",
       "metin": "90"
      },
      {
       "id": "aBQP",
       "tur": "aci",
       "a": "B",
       "v": "Q",
       "c": "P",
       "metin": "45"
      }
     ],
     "vurgu": [
      "PQ"
     ],
     "bolge": [
      [
       "P",
       "B",
       "Q"
      ]
     ],
     "gizle": [
      "uPC",
      "aBQC",
      "aAPB"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"379.43,524.18 669.69,600 745.5100000000001,309.73999999999995\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"250\" y1=\"600\" x2=\"669.69\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"600\" x2=\"669.69\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"180.31\" x2=\"250\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"180.31\" x2=\"250\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"250\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"669.69\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"669.69\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"600\" x2=\"745.5100000000001\" y2=\"309.73999999999995\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"745.5100000000001\" y1=\"309.73999999999995\" x2=\"669.69\" y2=\"180.31\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"745.5100000000001\" y2=\"309.73999999999995\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><text x=\"324.824154223172\" y=\"579.3470275798621\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><text x=\"519.5053204158024\" y=\"581.4407161185599\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">6</text><text x=\"724.8570275798623\" y=\"234.91584577682798\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><text x=\"726.9507161185601\" y=\"459.9246795841977\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">6</text><path d=\"M654.2094271051521 595.9562563326418 L658.2531707725102 580.4756834377939 L673.7337436673582 584.5194271051521\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M735.4006408316047 348.44143223711984 A40 40 0 0 1 710.9955584020782 329.9576487550763\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"708.0771482299309\" y=\"359.1645041286205\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">45°</text><circle cx=\"250\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"235.4613309916775\" y=\"613.73415827295\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"669.69\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"685.2299883347397\" y=\"612.5900263127667\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"669.69\" cy=\"180.31\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"683.5006285539744\" y=\"165.84395220026732\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"250\" cy=\"180.31\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"237.3297897233617\" y=\"164.83531837013217\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"379.43\" cy=\"524.18\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"369.1400848914495\" y=\"541.3298585142509\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text><circle cx=\"745.5100000000001\" cy=\"309.73999999999995\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"764.3556374797154\" y=\"303.0435869315618\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P&#39;</text>",
      "kutu": {
       "x": 180,
       "y": 110.31,
       "w": 635.5100000000001,
       "h": 559.69
      }
     }
    },
    {
     "baslik": "Dik açı ve Pisagor",
     "metin": "<p>s(PP'C) = 135° − 45° = <b>90°</b>. PP'C dik üçgeninde x² = (6√2)² + 3² = 81, yani <b>x = 9</b>.</p>",
     "ekle": [
      {
       "id": "aPQC",
       "tur": "aci",
       "a": "P",
       "v": "Q",
       "c": "C",
       "metin": "90"
      },
      {
       "id": "uPQ",
       "tur": "uz",
       "a": "P",
       "b": "Q",
       "metin": "6√2"
      }
     ],
     "vurgu": [
      "PQ",
      "QC",
      "PC"
     ],
     "bolge": [
      [
       "P",
       "Q",
       "C"
      ]
     ],
     "gizle": [
      "aBQC",
      "aAPB",
      "aBQP",
      "aPBQ",
      "uBQ",
      "uPB",
      "uPA"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"379.43,524.18 745.5100000000001,309.73999999999995 669.69,180.31\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"250\" y1=\"600\" x2=\"669.69\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"600\" x2=\"669.69\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"180.31\" x2=\"250\" y2=\"180.31\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"180.31\" x2=\"250\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"250\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"669.69\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"669.69\" y2=\"180.31\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"669.69\" y1=\"600\" x2=\"745.5100000000001\" y2=\"309.73999999999995\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"745.5100000000001\" y1=\"309.73999999999995\" x2=\"669.69\" y2=\"180.31\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"379.43\" y1=\"524.18\" x2=\"745.5100000000001\" y2=\"309.73999999999995\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><text x=\"539.8432075465682\" y=\"365.1455258454267\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><text x=\"724.8570275798623\" y=\"234.91584577682798\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><path d=\"M731.7042233608314 317.8270595020305 L723.6168999822937 304.02143743814077 L737.4226766214625 295.9343779361102\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"572.5788243775382\" y=\"434.21722079896085\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">6√2</text><circle cx=\"250\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"235.4613309916775\" y=\"613.73415827295\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"669.69\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"685.2299883347397\" y=\"612.5900263127667\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"669.69\" cy=\"180.31\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"683.5006285539744\" y=\"165.84395220026732\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"250\" cy=\"180.31\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"237.3297897233617\" y=\"164.83531837013217\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"379.43\" cy=\"524.18\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"369.1400848914495\" y=\"541.3298585142509\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text><circle cx=\"745.5100000000001\" cy=\"309.73999999999995\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"764.3556374797154\" y=\"303.0435869315618\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P&#39;</text>",
      "kutu": {
       "x": 180,
       "y": 110.31,
       "w": 635.5100000000001,
       "h": 559.69
      }
     }
    }
   ]
  },
  {
   "id": "2026-H50-mat",
   "hafta": "2026-H50",
   "tur": "matematik",
   "baslik": "Köşegenleri boyalı tahtada kaleler",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Kombinatorik",
    "Satranç tahtası"
   ],
   "zorluk": 2,
   "baslangic": "2026-12-07",
   "cozumTarihi": "2026-12-13",
   "metin": "Zehra, 5×5'lik bir satranç tahtasının iki köşegeni üzerindeki 9 karenin hepsini boyuyor. Sonra boyalı olmayan karelere 5 kale yerleştiriyor; her satırda ve her sütunda tam bir kale olacak biçimde (böylece hiçbir kale bir diğerini tehdit etmez). Zehra bu 5 kaleyi kaç farklı biçimde yerleştirebilir?",
   "ipuclari": [
    "Satırları ve sütunları 1'den 5'e numarala. Her satırda hangi sütunların yasak (boyalı) olduğunu yaz: 1. ve 5. satırlar aynı iki sütunu, 2. ve 4. satırlar başka iki sütunu, ortadaki 3. satır yalnızca bir sütunu yasaklar.",
    "Ortadaki satırın kalesinden başla: 3. sütun dışında 4 seçeneği var. Bu seçenekleri iki gruba ayır: kale 1. ya da 5. sütundaysa ve 2. ya da 4. sütundaysa.",
    "Örneğin ortadaki kale 1. sütundaysa 5. sütundaki kaleyi yalnızca 2. ya da 4. satır taşıyabilir (1. ve 5. satırlarda o kare boyalı). Geriye kalan satırların hangi sütunları alabileceğini adım adım daralt ve her durumda say."
   ],
   "birim": "",
   "esin": "TÜBİTAK Ortaokul 1. aşama kombinatorik (satranç tahtası) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cevapOzet": "a599ec1c989277a222eebde8d190b063b0c032c0771e23eefa79801fc9e7191a",
   "cozum": "<p><b>1. Yasak kareler.</b> Satırları ve sütunları 1'den 5'e numaralayalım. Boyalı kareler (i, i) ve (i, 6 − i) kareleridir. Buna göre 1. ve 5. satırlarda 1. ve 5. sütunlar, 2. ve 4. satırlarda 2. ve 4. sütunlar, 3. satırda yalnızca 3. sütun yasaktır. Her satırda ve sütunda bir kale olacağından her satıra farklı bir sütun seçiyoruz.</p>\n<p><b>2. Ortadaki kale 1. ya da 5. sütunda.</b> Diyelim 1. sütunda. 5. sütundaki kaleyi 1. ve 5. satır taşıyamaz (boyalı), öyleyse onu 2. ya da 4. satır taşır. 2. ve 4. satırların kullanabileceği sütunlar {1, 3, 5}'ten 1 çıktı: {3, 5}. Bu iki satır 3. ve 5. sütunları paylaşır: <b>2</b> yol. Geriye 1. ve 5. satırlarla 2. ve 4. sütunlar kalır; ikisi de serbest: <b>2</b> yol. Toplam 2 · 2 = 4; ortadaki kale 5. sütunda da olabileceğinden <b>8</b>.</p>\n<p><b>3. Ortadaki kale 2. ya da 4. sütunda.</b> Diyelim 2. sütunda. Kalan sütunlar 1, 3, 4, 5. 1. ve 5. sütunları 1. ve 5. satırlar taşıyamaz, demek ki bu iki sütunu 2. ve 4. satırlar alır: <b>2</b> yol. Geriye 1. ve 5. satırlar için 3. ve 4. sütunlar kalır: <b>2</b> yol. Toplam 4; ortadaki kale 4. sütunda da olabilir: <b>8</b>.</p>\n<p><b>4. Sonuç.</b> 8 + 8 = <b>16</b> yerleştirme vardır.</p>\n<p><i>Bir adım ileri:</i> Aynı soruyu 6×6'lık tahta için çöz: iki köşegendeki 12 kare boyalı, 6 kale. (Cevap: 80. İpucu: bu kez ortada tek bir satır yoktur; satırları (1, 6), (2, 5), (3, 4) çiftlerine ayır, her çift aynı iki sütunu yasaklar.)</p>",
   "cevapAcik": "16"
  },
  {
   "id": "2026-H50-geo",
   "hafta": "2026-H50",
   "tur": "geometri",
   "baslik": "Kenarortay değil, ama yarı",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Geometri",
    "Alan",
    "Oran"
   ],
   "zorluk": 2,
   "baslangic": "2026-12-07",
   "cozumTarihi": "2026-12-13",
   "metin": "ABC üçgeninde D noktası [BC] kenarı üzerinde ve |BD| = 2·|DC| olsun. E noktası [AD]'nin orta noktasıdır ve BE ∩ AC = {F} olsun. ABC üçgeninin alanı 90 birimkare olduğuna göre AEF üçgeninin alanı kaç birimkaredir?",
   "ipuclari": [
    "AEF üçgeninin alanını ADC üçgeninin alanıyla karşılaştırmak kolaydır; bunun için F'nin [AC]'yi hangi oranda böldüğünü bilmek gerekir.",
    "Oranı bulmak için bir paralel çiz: D'den BF doğrusuna paralel bir doğru çiz ve AC'yi G noktasında kessin. ADG üçgeninde E orta nokta ve EF ∥ DG ise F nerededir?",
    "F, [AG]'nin orta noktası olur. Bu kez CBF üçgeninde DG ∥ BF ve |CD| / |CB| = 1/3 bilgisini kullanarak |CG| ile |CF| arasındaki ilişkiyi bul; sonra |AF| / |AC| oranını yaz."
   ],
   "cevapMetin": "6",
   "birim": "",
   "esin": "TÜBİTAK Ortaokul 1. aşama geometri (alan-oran, paralel ek çizim) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "sekil": {
    "nesne": [
     {
      "id": "A",
      "tur": "nokta",
      "ad": "A",
      "x": 380,
      "y": 140
     },
     {
      "id": "B",
      "tur": "nokta",
      "ad": "B",
      "x": 200,
      "y": 560
     },
     {
      "id": "C",
      "tur": "nokta",
      "ad": "C",
      "x": 800,
      "y": 560
     },
     {
      "id": "D",
      "tur": "nokta",
      "ad": "D",
      "x": 600,
      "y": 560
     },
     {
      "id": "E",
      "tur": "nokta",
      "ad": "E",
      "x": 490,
      "y": 350
     },
     {
      "id": "F",
      "tur": "nokta",
      "ad": "F",
      "x": 548,
      "y": 308
     },
     {
      "id": "AB",
      "tur": "parca",
      "p": "A",
      "q": "B"
     },
     {
      "id": "BC",
      "tur": "parca",
      "p": "B",
      "q": "C"
     },
     {
      "id": "AC",
      "tur": "parca",
      "p": "A",
      "q": "C"
     },
     {
      "id": "AD",
      "tur": "parca",
      "p": "A",
      "q": "D"
     },
     {
      "id": "BF",
      "tur": "parca",
      "p": "B",
      "q": "F"
     },
     {
      "id": "cAE",
      "tur": "centik",
      "a": "A",
      "b": "E",
      "n": 1
     },
     {
      "id": "cED",
      "tur": "centik",
      "a": "E",
      "b": "D",
      "n": 1
     },
     {
      "id": "uBD",
      "tur": "uz",
      "a": "B",
      "b": "D",
      "metin": "2k"
     },
     {
      "id": "uDC",
      "tur": "uz",
      "a": "D",
      "b": "C",
      "metin": "k"
     }
    ],
    "olcek": null,
    "uyduruldu": true
   },
   "svg": {
    "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"380\" y1=\"140\" x2=\"200\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"560\" x2=\"800\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"800\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"600\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"560\" x2=\"548\" y2=\"308\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"443.9004978068625\" y1=\"242.5956001185253\" x2=\"426.0995021931375\" y2=\"247.4043998814747\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"553.9004978068625\" y1=\"452.5956001185253\" x2=\"536.0995021931375\" y2=\"457.4043998814747\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"400\" y=\"580\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2k</text><text x=\"700\" y=\"580\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">k</text><circle cx=\"380\" cy=\"140\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"371.78437545592135\" y=\"121.76532113387427\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"200\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"182.00583776267771\" y=\"568.7298410854336\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"800\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"817.9246085464193\" y=\"568.8717759472177\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"600\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"611.0152620691707\" y=\"576.6932322079185\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"490\" cy=\"350\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"485.95816942544263\" y=\"330.4126672156066\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"548\" cy=\"308\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"555.8783859715834\" y=\"289.61709939963885\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
    "kutu": {
     "x": 130,
     "y": 70,
     "w": 740,
     "h": 560
    }
   },
   "cozum": "<p><b>1. Ek çizim: paralel.</b> F'nin [AC]'yi hangi oranda böldüğünü bulmak için D'den BF doğrusuna paralel bir doğru çizelim; AC'yi G noktasında kessin.</p>\n<p><b>2. Orta taban.</b> ADG üçgeninde E, [AD]'nin orta noktasıdır ve EF ∥ DG. Öyleyse F de [AG]'nin orta noktasıdır: <b>|AF| = |FG|</b>.</p>\n<p><b>3. İkinci oran.</b> CBF üçgeninde DG ∥ BF olduğundan |CG| / |CF| = |CD| / |CB| = 1/3. |CG| = m dersek |CF| = 3m, |GF| = 2m ve |AF| = 2m. Böylece |AC| = 5m ve <b>|AF| / |AC| = 2/5</b>.</p>\n<p><b>4. Alanlar.</b> Aynı yüksekliğe sahip üçgenlerin alanları tabanlarıyla orantılıdır: alan(ADC) = 90 · 1/3 = 30, alan(ADF) = 30 · 2/5 = 12, alan(AEF) = 12 · 1/2 = <b>6</b>.</p>\n<p><i>Başka bir yol (Menelaus):</i> ADC üçgeni ve B, E, F doğrusu için (|AE|/|ED|) · (|DB|/|BC|) · (|CF|/|FA|) = 1, yani 1 · (2/3) · (|CF|/|FA|) = 1 ve |CF|/|FA| = 3/2.</p>\n<p><i>Bir adım ileri:</i> |BD| = 2·|DC| yerine |BD| = n·|DC| olsaydı (E yine [AD]'nin orta noktası) |AF| / |AC| oranı kaç olurdu? (Cevap: n / (2n + 1). n = 1 için 1/3: bu durumda E, ABC'nin hangi özel noktasıyla ilişkilidir?)</p>",
   "cevapAcik": "6",
   "adimlar": [
    {
     "baslik": "Ek çizim: D'den BF'ye paralel",
     "metin": "<p>F'nin [AC] üzerindeki yerini bulmak için D'den BF doğrusuna <b>paralel</b> bir doğru çizelim; AC'yi <b>G</b> noktasında kessin.</p>",
     "ekle": [
      {
       "id": "G",
       "tur": "nokta",
       "ad": "G",
       "uzerinde": "AC",
       "t": 0.8
      },
      {
       "id": "DG",
       "tur": "parca",
       "p": "D",
       "q": "G"
      }
     ],
     "vurgu": [
      "DG",
      "BF"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"380\" y1=\"140\" x2=\"200\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"560\" x2=\"800\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"800\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"600\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"560\" x2=\"548\" y2=\"308\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"600\" y1=\"560\" x2=\"716\" y2=\"476\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"443.9004978068625\" y1=\"242.5956001185253\" x2=\"426.0995021931375\" y2=\"247.4043998814747\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"553.9004978068625\" y1=\"452.5956001185253\" x2=\"536.0995021931375\" y2=\"457.4043998814747\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"400\" y=\"580\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2k</text><text x=\"700\" y=\"580\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">k</text><circle cx=\"380\" cy=\"140\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"371.78437545592135\" y=\"121.76532113387427\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"200\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"182.00583776267771\" y=\"568.7298410854336\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"800\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"817.9246085464193\" y=\"568.8717759472177\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"600\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"611.0152620691707\" y=\"576.6932322079185\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"490\" cy=\"350\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"485.95816942544263\" y=\"330.4126672156066\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"548\" cy=\"308\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"555.8783859715834\" y=\"289.61709939963885\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text><circle cx=\"716\" cy=\"476\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"735.1786851162249\" y=\"481.67256883719324\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">G</text>",
      "kutu": {
       "x": 130,
       "y": 70,
       "w": 740,
       "h": 560
      }
     }
    },
    {
     "baslik": "ADG üçgeninde orta taban",
     "metin": "<p>ADG üçgeninde E, [AD]'nin orta noktasıdır ve EF ∥ DG. Bir kenarın orta noktasından geçip başka bir kenara paralel olan doğru üçüncü kenarı da ortalar: <b>|AF| = |FG|</b>.</p>",
     "ekle": [
      {
       "id": "cAF",
       "tur": "centik",
       "a": "A",
       "b": "F",
       "n": 2
      },
      {
       "id": "cFG",
       "tur": "centik",
       "a": "F",
       "b": "G",
       "n": 2
      }
     ],
     "vurgu": [
      "DG",
      "BF",
      "AD"
     ],
     "bolge": [
      [
       "A",
       "D",
       "G"
      ]
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"380,140 600,560 716,476\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"200\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"560\" x2=\"800\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"800\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"600\" y2=\"560\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"560\" x2=\"548\" y2=\"308\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"600\" y1=\"560\" x2=\"716\" y2=\"476\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"443.9004978068625\" y1=\"242.5956001185253\" x2=\"426.0995021931375\" y2=\"247.4043998814747\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"553.9004978068625\" y1=\"452.5956001185253\" x2=\"536.0995021931375\" y2=\"457.4043998814747\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"469.65685424949237\" y1=\"216.92893218813455\" x2=\"454.1005050633883\" y2=\"226.82842712474618\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"473.8994949366117\" y1=\"221.17157287525382\" x2=\"458.34314575050763\" y2=\"231.07106781186545\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"637.6568542494924\" y1=\"384.9289321881345\" x2=\"622.1005050633883\" y2=\"394.82842712474616\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"641.8994949366117\" y1=\"389.17157287525384\" x2=\"626.3431457505076\" y2=\"399.0710678118655\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"400\" y=\"580\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2k</text><text x=\"700\" y=\"580\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">k</text><circle cx=\"380\" cy=\"140\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"371.78437545592135\" y=\"121.76532113387427\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"200\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"182.00583776267771\" y=\"568.7298410854336\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"800\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"817.9246085464193\" y=\"568.8717759472177\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"600\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"611.0152620691707\" y=\"576.6932322079185\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"490\" cy=\"350\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"485.95816942544263\" y=\"330.4126672156066\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"548\" cy=\"308\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"555.8783859715834\" y=\"289.61709939963885\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text><circle cx=\"716\" cy=\"476\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"735.1786851162249\" y=\"481.67256883719324\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">G</text>",
      "kutu": {
       "x": 130,
       "y": 70,
       "w": 740,
       "h": 560
      }
     }
    },
    {
     "baslik": "CBF üçgeninde oran",
     "metin": "<p>CBF üçgeninde DG ∥ BF ve |CD| / |CB| = k / 3k = 1/3. Paralellikten |CG| / |CF| = 1/3 olur. |CG| = m dersek |CF| = 3m, yani |GF| = 2m ve |AF| = |FG| = 2m.</p><p>Böylece |AC| = 2m + 2m + m = 5m ve <b>|AF| / |AC| = 2/5</b>.</p>",
     "ekle": [
      {
       "id": "uCG",
       "tur": "uz",
       "a": "G",
       "b": "C",
       "metin": "m"
      },
      {
       "id": "uGF",
       "tur": "uz",
       "a": "F",
       "b": "G",
       "metin": "2m"
      },
      {
       "id": "uAF",
       "tur": "uz",
       "a": "A",
       "b": "F",
       "metin": "2m"
      }
     ],
     "vurgu": [
      "DG",
      "BF"
     ],
     "bolge": [
      [
       "C",
       "B",
       "F"
      ]
     ],
     "gizle": [
      "cAF",
      "cFG"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"800,560 200,560 548,308\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"200\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"560\" x2=\"800\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"800\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"600\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"560\" x2=\"548\" y2=\"308\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"600\" y1=\"560\" x2=\"716\" y2=\"476\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"443.9004978068625\" y1=\"242.5956001185253\" x2=\"426.0995021931375\" y2=\"247.4043998814747\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"553.9004978068625\" y1=\"452.5956001185253\" x2=\"536.0995021931375\" y2=\"457.4043998814747\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"400\" y=\"580\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2k</text><text x=\"700\" y=\"580\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">k</text><text x=\"772.142135623731\" y=\"503.85786437626905\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">m</text><text x=\"646.142135623731\" y=\"377.85786437626905\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2m</text><text x=\"478.14213562373095\" y=\"209.85786437626905\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2m</text><circle cx=\"380\" cy=\"140\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"371.78437545592135\" y=\"121.76532113387427\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"200\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"182.00583776267771\" y=\"568.7298410854336\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"800\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"817.9246085464193\" y=\"568.8717759472177\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"600\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"611.0152620691707\" y=\"576.6932322079185\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"490\" cy=\"350\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"485.95816942544263\" y=\"330.4126672156066\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"548\" cy=\"308\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"555.8783859715834\" y=\"289.61709939963885\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text><circle cx=\"716\" cy=\"476\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"735.1786851162249\" y=\"481.67256883719324\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">G</text>",
      "kutu": {
       "x": 130,
       "y": 70,
       "w": 740,
       "h": 560
      }
     }
    },
    {
     "baslik": "Alanları zincirle",
     "metin": "<p>ADC ve ABC üçgenleri A'dan aynı yüksekliğe sahiptir: alan(ADC) = 90 · 1/3 = 30. ADF ile ADC, D'den aynı yüksekliğe sahiptir: alan(ADF) = 30 · 2/5 = 12. AEF ile ADF, F'den aynı yüksekliğe sahiptir ve |AE| = |AD|/2: alan(AEF) = 12 / 2 = <b>6</b>.</p>",
     "ekle": [],
     "vurgu": [
      "AD",
      "BF"
     ],
     "bolge": [
      [
       "A",
       "E",
       "F"
      ]
     ],
     "gizle": [
      "cAF",
      "cFG",
      "uGF",
      "uCG"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"380,140 490,350 548,308\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"200\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"560\" x2=\"800\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"800\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"140\" x2=\"600\" y2=\"560\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"560\" x2=\"548\" y2=\"308\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"600\" y1=\"560\" x2=\"716\" y2=\"476\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"443.9004978068625\" y1=\"242.5956001185253\" x2=\"426.0995021931375\" y2=\"247.4043998814747\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"553.9004978068625\" y1=\"452.5956001185253\" x2=\"536.0995021931375\" y2=\"457.4043998814747\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"400\" y=\"580\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2k</text><text x=\"700\" y=\"580\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">k</text><text x=\"478.14213562373095\" y=\"209.85786437626905\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2m</text><circle cx=\"380\" cy=\"140\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"371.78437545592135\" y=\"121.76532113387427\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"200\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"182.00583776267771\" y=\"568.7298410854336\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"800\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"817.9246085464193\" y=\"568.8717759472177\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"600\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"611.0152620691707\" y=\"576.6932322079185\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"490\" cy=\"350\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"485.95816942544263\" y=\"330.4126672156066\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"548\" cy=\"308\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"555.8783859715834\" y=\"289.61709939963885\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text><circle cx=\"716\" cy=\"476\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"735.1786851162249\" y=\"481.67256883719324\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">G</text>",
      "kutu": {
       "x": 130,
       "y": 70,
       "w": 740,
       "h": 560
      }
     }
    }
   ]
  },
  {
   "id": "2026-H49-mat",
   "hafta": "2026-H49",
   "tur": "matematik",
   "baslik": "Kareye tamamla, noktaları say",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Cebir",
    "Kareye tamamlama"
   ],
   "zorluk": 2,
   "baslangic": "2026-11-30",
   "cozumTarihi": "2026-12-06",
   "metin": "x ve y tam sayılar olmak üzere<br>x<sup>2</sup> − 2xy + 2y<sup>2</sup> − 6y + 2026 ≤ 2030<br>eşitsizliğini sağlayan kaç tane (x, y) ikilisi vardır? (Örneğin (3, 3) böyle bir ikilidir: 9 − 18 + 18 − 18 + 2026 = 2017 ≤ 2030.)",
   "ipuclari": [
    "Sol taraftaki ifadeyi tek tek denemek yerine iki tam karenin toplamı olarak yazmayı dene. İşe x<sup>2</sup> − 2xy terimini bir tam kareye tamamlayarak başla.",
    "x<sup>2</sup> − 2xy + 2y<sup>2</sup> = (x − y)<sup>2</sup> + y<sup>2</sup> olur. Geriye kalan y<sup>2</sup> − 6y terimini de kareye tamamla. Eşitsizlik hangi basit biçime dönüşüyor?",
    "(x − y)<sup>2</sup> + (y − 3)<sup>2</sup> ≤ 13 elde edilir. u = x − y ve v = y − 3 de tam sayılardır ve her (u, v) ikilisi tam olarak bir (x, y) ikilisine karşılık gelir. u<sup>2</sup> + v<sup>2</sup> ≤ 13 olan (u, v) tam sayı ikililerini u = 0, ±1, ±2, ±3 durumlarına ayırarak say."
   ],
   "birim": "",
   "esin": "TÜBİTAK Ortaokul 1. aşama cebir (kareye tamamlama) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cevapOzet": "5ab8d1b48b7866063eb74c157ea39e39be1f7be8bf9b4f6f417c7893f2ee8e2b",
   "cozum": "<p><b>1. Kareye tamamla.</b> x<sup>2</sup> − 2xy + 2y<sup>2</sup> = (x − y)<sup>2</sup> + y<sup>2</sup> ve y<sup>2</sup> − 6y = (y − 3)<sup>2</sup> − 9 olduğundan sol taraf (x − y)<sup>2</sup> + (y − 3)<sup>2</sup> + 2017 olur. Eşitsizlik <b>(x − y)<sup>2</sup> + (y − 3)<sup>2</sup> ≤ 13</b> biçimine dönüşür.</p>\n<p><b>2. Yeni değişkenler.</b> u = x − y ve v = y − 3 diyelim. x, y tam sayı ise u, v de tam sayıdır; tersine her (u, v) için y = v + 3, x = u + v + 3 tek bir (x, y) verir. Öyleyse <b>u<sup>2</sup> + v<sup>2</sup> ≤ 13</b> olan (u, v) tam sayı ikililerini saymak yeter.</p>\n<p><b>3. Sayma.</b> u<sup>2</sup> ≤ 13 olduğundan u ∈ {0, ±1, ±2, ±3}.</p>\n<p>• u = 0: v<sup>2</sup> ≤ 13 → v ∈ {−3, …, 3}: 7 · u = ±1: v<sup>2</sup> ≤ 12 → 7 + 7 · u = ±2: v<sup>2</sup> ≤ 9 → 7 + 7 · u = ±3: v<sup>2</sup> ≤ 4 → 5 + 5.</p>\n<p><b>4. Sonuç.</b> 7 + 14 + 14 + 10 = <b>45</b> ikili vardır. (Örnekteki (3, 3) ikilisi u = v = 0 noktasıdır.)</p>\n<p><i>Bir adım ileri:</i> Aynı ifadenin x, y gerçel sayılar için alabileceği en küçük değer kaçtır ve bu değer hangi (x, y) için alınır? (Cevap: 2017, x = y = 3.) Eşitsizlik ≤ 2030 yerine = 2030 olsaydı kaç tam sayı çözüm olurdu? (u<sup>2</sup> + v<sup>2</sup> = 13 → 8 çözüm.)</p>",
   "cevapAcik": "45"
  },
  {
   "id": "2026-H49-geo",
   "hafta": "2026-H49",
   "tur": "geometri",
   "baslik": "Açıortay ve kenar toplamı",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Geometri",
    "Açı",
    "Eşlik"
   ],
   "zorluk": 2,
   "baslangic": "2026-11-30",
   "cozumTarihi": "2026-12-06",
   "metin": "ABC üçgeninde [AD], A açısının açıortayı ve D noktası [BC] kenarı üzerinde olsun. s(ABC) = 76° ve |AC| = |AB| + |BD| olduğuna göre s(BAC) = x kaç derecedir?",
   "ipuclari": [
    "|AB| + |BD| toplamı tek bir parça değil. Bu eşitliği kullanmak için |AB| uzunluğunu [AC] üzerine taşımayı düşün.",
    "[AC] üzerinde |AE| = |AB| olacak biçimde bir E noktası al ve [DE]'yi çiz. ABD ile AED üçgenlerini karşılaştır: hangi kenarlar ve açılar eşit?",
    "ABD ≅ AED olduğundan |DE| = |DB| ve s(AED) = 76° olur. Ayrıca |EC| = |AC| − |AE| = |BD|. EDC üçgeni nasıl bir üçgendir? s(AED) açısı EDC üçgeninin bir dış açısıdır."
   ],
   "cevapMetin": "66",
   "birim": "°",
   "esin": "TÜBİTAK Ortaokul 1. aşama geometri (açı, ek çizim) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "sekil": {
    "nesne": [
     {
      "id": "A",
      "tur": "nokta",
      "ad": "A",
      "x": 311.3,
      "y": 193.81
     },
     {
      "id": "B",
      "tur": "nokta",
      "ad": "B",
      "x": 220,
      "y": 560
     },
     {
      "id": "C",
      "tur": "nokta",
      "ad": "C",
      "x": 780,
      "y": 560
     },
     {
      "id": "D",
      "tur": "nokta",
      "ad": "D",
      "x": 437.39,
      "y": 560
     },
     {
      "id": "AB",
      "tur": "parca",
      "p": "A",
      "q": "B"
     },
     {
      "id": "BC",
      "tur": "parca",
      "p": "B",
      "q": "C"
     },
     {
      "id": "AC",
      "tur": "parca",
      "p": "A",
      "q": "C"
     },
     {
      "id": "AD",
      "tur": "parca",
      "p": "A",
      "q": "D"
     },
     {
      "id": "yBAD",
      "tur": "yay",
      "a": "B",
      "v": "A",
      "c": "D",
      "n": 1
     },
     {
      "id": "yDAC",
      "tur": "yay",
      "a": "D",
      "v": "A",
      "c": "C",
      "n": 1
     },
     {
      "id": "aABC",
      "tur": "aci",
      "a": "A",
      "v": "B",
      "c": "C",
      "metin": "76"
     },
     {
      "id": "aBAC",
      "tur": "aci",
      "a": "B",
      "v": "A",
      "c": "C",
      "metin": "x"
     }
    ],
    "olcek": null,
    "uyduruldu": true
   },
   "cozum": "<p><b>1. Ek çizim: |AB|'yi [AC] üzerine taşı.</b> |AB| + |BD| toplamını tek bir parçayla karşılaştırmak için [AC] üzerinde <b>|AE| = |AB|</b> olan E noktasını alalım (|AC| &gt; |AB| olduğundan E, [AC]'nin içindedir) ve [DE]'yi çizelim.</p>\n<p><b>2. Eş üçgenler.</b> ABD ve AED üçgenlerinde |AB| = |AE|, s(BAD) = s(DAE) (AD açıortay) ve [AD] ortaktır. Kenar-açı-kenar eşliğinden ABD ≅ AED: <b>|DE| = |DB|</b> ve <b>s(AED) = s(ABD) = 76°</b>.</p>\n<p><b>3. İkizkenar EDC.</b> |EC| = |AC| − |AE| = |AC| − |AB| = |BD| = |DE|. Demek ki EDC ikizkenardır: s(EDC) = s(ECD) = y diyelim (y = s(ACB)).</p>\n<p><b>4. Dış açı.</b> s(AED), EDC üçgeninin E köşesindeki dış açısıdır: 76° = s(AED) = y + y, yani <b>s(ACB) = 38°</b>. ABC üçgeninde x = 180° − 76° − 38° = <b>66°</b>.</p>\n<p><i>Bir adım ileri:</i> Aynı ek çizimle şunu gösterebilirsin: AD açıortay ve |AC| = |AB| + |BD| ise her üçgende <b>s(ABC) = 2·s(ACB)</b> olur. Tersi de doğru mudur? s(ABC) = 2·s(ACB) olan bir üçgende |AC| = |AB| + |BD| olduğunu gösteriniz. (İpucu: yine [AC] üzerinde |AE| = |AB| al. Eşlikten s(AED) = s(ABC) = 2·s(ACB) çıkar; dış açıdan s(EDC) = s(ACB) olur, yani |EC| = |ED| = |BD|.)</p>",
   "cevapAcik": "66",
   "svg": {
    "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"220\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"220\" y1=\"560\" x2=\"780\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"780\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"437.39\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M305.49395960415586 217.09711864790975 A24 24 0 0 0 319.1136728968209 216.5024330088575\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M319.1136728968209 216.5024330088575 A24 24 0 0 0 330.21223015451994 208.58591115912878\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M228.2252238941125 527.0099152487945 A34 34 0 0 1 254 560\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"264.12853920682716\" y=\"525.5228767518008\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">76°</text><path d=\"M303.0747761058875 226.80008475120547 A34 34 0 0 0 338.0923260522366 214.74254080876577\" fill=\"none\" stroke=\"#ff6fa0\" stroke-width=\"2.4\"/><text x=\"329.5318633490835\" y=\"246.75902415361728\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><circle cx=\"311.3\" cy=\"193.81\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"302.96719642688396\" y=\"175.62857033641566\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"220\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"201.57052480236501\" y=\"567.7688122605555\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"780\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"799.3229178662722\" y=\"565.1599268534833\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"437.39\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"437.4375161825638\" y=\"579.9999435552302\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text>",
    "kutu": {
     "x": 150,
     "y": 123.81,
     "w": 700,
     "h": 506.19
    }
   },
   "adimlar": [
    {
     "baslik": "Ek çizim: |AB|'yi [AC] üzerine taşı",
     "metin": "<p>|AB| + |BD| toplamını tek bir parçayla karşılaştırabilmek için [AC] üzerinde <b>|AE| = |AB|</b> olacak biçimde bir E noktası alalım (|AC| &gt; |AB| olduğundan E, [AC]'nin içindedir) ve [DE]'yi çizelim.</p>",
     "ekle": [
      {
       "id": "E",
       "tur": "nokta",
       "ad": "E",
       "uzerinde": "AC",
       "t": 0.6345
      },
      {
       "id": "DE",
       "tur": "parca",
       "p": "D",
       "q": "E"
      },
      {
       "id": "cAB",
       "tur": "centik",
       "a": "A",
       "b": "B",
       "n": 1
      },
      {
       "id": "cAE",
       "tur": "centik",
       "a": "A",
       "b": "E",
       "n": 1
      }
     ],
     "vurgu": [
      "DE"
     ],
     "gizle": [
      "aBAC"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"220\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"220\" y1=\"560\" x2=\"780\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"780\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"437.39\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"437.39\" y1=\"560\" x2=\"608.6901499999999\" y2=\"426.157555\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"273.89883279331247\" y1=\"381.0228583691007\" x2=\"257.4011672066875\" y2=\"372.78714163089927\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"467.1120608642166\" y1=\"304.1230171219824\" x2=\"452.8780891357833\" y2=\"315.84453787801755\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M305.49395960415586 217.09711864790975 A24 24 0 0 0 319.1136728968209 216.5024330088575\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M319.1136728968209 216.5024330088575 A24 24 0 0 0 330.21223015451994 208.58591115912878\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M228.2252238941125 527.0099152487945 A34 34 0 0 1 254 560\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"264.12853920682716\" y=\"525.5228767518008\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">76°</text><circle cx=\"311.3\" cy=\"193.81\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"302.96719642688396\" y=\"175.62857033641566\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"220\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"201.57052480236501\" y=\"567.7688122605555\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"780\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"799.3229178662722\" y=\"565.1599268534833\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"437.39\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"437.4375161825638\" y=\"579.9999435552302\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"608.6901499999999\" cy=\"426.157555\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"628.1084695404434\" y=\"421.36914542841663\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text>",
      "kutu": {
       "x": 150,
       "y": 123.81,
       "w": 700,
       "h": 506.19
      }
     }
    },
    {
     "baslik": "Eş üçgenler: ABD ≅ AED",
     "metin": "<p>ABD ve AED üçgenlerinde |AB| = |AE|, s(BAD) = s(DAE) (açıortay) ve [AD] ortak kenardır. Kenar-açı-kenar eşliğinden <b>ABD ≅ AED</b>.</p><p>Öyleyse <b>|DE| = |DB|</b> ve <b>s(AED) = s(ABD) = 76°</b>.</p>",
     "ekle": [
      {
       "id": "cBD",
       "tur": "centik",
       "a": "B",
       "b": "D",
       "n": 2
      },
      {
       "id": "cDE",
       "tur": "centik",
       "a": "D",
       "b": "E",
       "n": 2
      },
      {
       "id": "aAED",
       "tur": "aci",
       "a": "A",
       "v": "E",
       "c": "D",
       "metin": "76"
      }
     ],
     "vurgu": [
      "AD",
      "DE"
     ],
     "bolge": [
      [
       "A",
       "B",
       "D"
      ],
      [
       "A",
       "E",
       "D"
      ]
     ],
     "gizle": [
      "aBAC"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"311.3,193.81 220,560 437.39,560\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"311.3,193.81 608.6901499999999,426.157555 437.39,560\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"220\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"220\" y1=\"560\" x2=\"780\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"780\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"437.39\" y2=\"560\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"437.39\" y1=\"560\" x2=\"608.6901499999999\" y2=\"426.157555\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"273.89883279331247\" y1=\"381.0228583691007\" x2=\"257.4011672066875\" y2=\"372.78714163089927\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"467.1120608642166\" y1=\"304.1230171219824\" x2=\"452.8780891357833\" y2=\"315.84453787801755\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"327.695\" y1=\"551\" x2=\"323.695\" y2=\"569\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"333.695\" y1=\"551\" x2=\"329.695\" y2=\"569\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"516.7109208121785\" y1=\"486.6025280246645\" x2=\"524.6412731293451\" y2=\"503.249134649608\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"521.4388768706547\" y1=\"482.908420350392\" x2=\"529.3692291878212\" y2=\"499.5550269753355\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M305.49395960415586 217.09711864790975 A24 24 0 0 0 319.1136728968209 216.5024330088575\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M319.1136728968209 216.5024330088575 A24 24 0 0 0 330.21223015451994 208.58591115912878\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M228.2252238941125 527.0099152487945 A34 34 0 0 1 254 560\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"264.12853920682716\" y=\"525.5228767518008\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">76°</text><path d=\"M577.1697664091333 401.531036401452 A40 40 0 0 0 577.170442943492 450.78493949514944\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"546.6901500058486\" y=\"426.1584066102806\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">76°</text><circle cx=\"311.3\" cy=\"193.81\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"302.96719642688396\" y=\"175.62857033641566\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"220\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"201.57052480236501\" y=\"567.7688122605555\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"780\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"799.3229178662722\" y=\"565.1599268534833\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"437.39\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"437.4375161825638\" y=\"579.9999435552302\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"608.6901499999999\" cy=\"426.157555\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"628.1084695404434\" y=\"421.36914542841663\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text>",
      "kutu": {
       "x": 150,
       "y": 123.81,
       "w": 700,
       "h": 506.19
      }
     }
    },
    {
     "baslik": "İkizkenar EDC",
     "metin": "<p>|EC| = |AC| − |AE| = |AC| − |AB| = <b>|BD|</b>. Demek ki |EC| = |BD| = |DE| ve EDC <b>ikizkenar üçgendir</b>: s(EDC) = s(ECD) = s(ACB).</p>",
     "ekle": [
      {
       "id": "cEC",
       "tur": "centik",
       "a": "E",
       "b": "C",
       "n": 2
      },
      {
       "id": "aEDC",
       "tur": "aci",
       "a": "E",
       "v": "D",
       "c": "C",
       "metin": "y"
      },
      {
       "id": "aECD",
       "tur": "aci",
       "a": "E",
       "v": "C",
       "c": "D",
       "metin": "y"
      }
     ],
     "vurgu": [
      "DE"
     ],
     "bolge": [
      [
       "E",
       "D",
       "C"
      ]
     ],
     "gizle": [
      "aBAC",
      "yBAD",
      "yDAC",
      "cAB",
      "cAE"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"608.6901499999999,426.157555 437.39,560 780,560\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"220\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"220\" y1=\"560\" x2=\"780\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"780\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"437.39\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"437.39\" y1=\"560\" x2=\"608.6901499999999\" y2=\"426.157555\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"327.695\" y1=\"551\" x2=\"323.695\" y2=\"569\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"333.695\" y1=\"551\" x2=\"329.695\" y2=\"569\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"516.7109208121785\" y1=\"486.6025280246645\" x2=\"524.6412731293451\" y2=\"503.249134649608\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"521.4388768706547\" y1=\"482.908420350392\" x2=\"529.3692291878212\" y2=\"499.5550269753355\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"699.0980320949016\" y1=\"485.3710282270913\" x2=\"684.8640603664683\" y2=\"497.09254898312656\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"703.8260896335316\" y1=\"489.06500601687344\" x2=\"689.5921179050983\" y2=\"500.7865267729087\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M228.2252238941125 527.0099152487945 A34 34 0 0 1 254 560\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"264.12853920682716\" y=\"525.5228767518008\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">76°</text><path d=\"M577.1697664091333 401.531036401452 A40 40 0 0 0 577.170442943492 450.78493949514944\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"546.6901500058486\" y=\"426.1584066102806\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">76°</text><path d=\"M474.7143164956693 530.8372831095932 A47.36632409527802 47.36632409527802 0 0 1 484.756324095278 560\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"502.97681640182327\" y=\"537.4155710108785\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">y</text><path d=\"M742.6733363497353 530.8371005716014 A47.368286039616066 47.368286039616066 0 0 0 732.6317139603839 560\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"714.4110183383466\" y=\"537.4158331421925\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">y</text><circle cx=\"311.3\" cy=\"193.81\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"302.96719642688396\" y=\"175.62857033641566\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"220\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"201.57052480236501\" y=\"567.7688122605555\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"780\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"799.3229178662722\" y=\"565.1599268534833\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"437.39\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"437.4375161825638\" y=\"579.9999435552302\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"608.6901499999999\" cy=\"426.157555\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"628.1084695404434\" y=\"421.36914542841663\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text>",
      "kutu": {
       "x": 150,
       "y": 123.81,
       "w": 700,
       "h": 506.19
      }
     }
    },
    {
     "baslik": "Dış açı ve sonuç",
     "metin": "<p>s(AED), EDC üçgeninin E köşesindeki dış açısıdır: s(AED) = s(EDC) + s(ECD) = 2y. Yani 2y = 76° ve <b>s(ACB) = y = 38°</b>.</p><p>ABC üçgeninde x = 180° − 76° − 38° = <b>66°</b>.</p>",
     "ekle": [],
     "vurgu": [
      "AC",
      "DE"
     ],
     "bolge": [
      [
       "E",
       "D",
       "C"
      ]
     ],
     "gizle": [
      "yBAD",
      "yDAC",
      "cAB",
      "cAE",
      "cBD"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"608.6901499999999,426.157555 437.39,560 780,560\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"220\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"220\" y1=\"560\" x2=\"780\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"780\" y2=\"560\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"311.3\" y1=\"193.81\" x2=\"437.39\" y2=\"560\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"437.39\" y1=\"560\" x2=\"608.6901499999999\" y2=\"426.157555\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"516.7109208121785\" y1=\"486.6025280246645\" x2=\"524.6412731293451\" y2=\"503.249134649608\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"521.4388768706547\" y1=\"482.908420350392\" x2=\"529.3692291878212\" y2=\"499.5550269753355\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"699.0980320949016\" y1=\"485.3710282270913\" x2=\"684.8640603664683\" y2=\"497.09254898312656\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"703.8260896335316\" y1=\"489.06500601687344\" x2=\"689.5921179050983\" y2=\"500.7865267729087\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M228.2252238941125 527.0099152487945 A34 34 0 0 1 254 560\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"264.12853920682716\" y=\"525.5228767518008\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">76°</text><path d=\"M303.0747761058875 226.80008475120547 A34 34 0 0 0 338.0923260522366 214.74254080876577\" fill=\"none\" stroke=\"#ff6fa0\" stroke-width=\"2.4\"/><text x=\"329.5318633490835\" y=\"246.75902415361728\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><path d=\"M577.1697664091333 401.531036401452 A40 40 0 0 0 577.170442943492 450.78493949514944\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"546.6901500058486\" y=\"426.1584066102806\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">76°</text><path d=\"M474.7143164956693 530.8372831095932 A47.36632409527802 47.36632409527802 0 0 1 484.756324095278 560\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"502.97681640182327\" y=\"537.4155710108785\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">y</text><path d=\"M742.6733363497353 530.8371005716014 A47.368286039616066 47.368286039616066 0 0 0 732.6317139603839 560\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"714.4110183383466\" y=\"537.4158331421925\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">y</text><circle cx=\"311.3\" cy=\"193.81\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"302.96719642688396\" y=\"175.62857033641566\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"220\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"201.57052480236501\" y=\"567.7688122605555\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"780\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"799.3229178662722\" y=\"565.1599268534833\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"437.39\" cy=\"560\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"437.4375161825638\" y=\"579.9999435552302\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"608.6901499999999\" cy=\"426.157555\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"628.1084695404434\" y=\"421.36914542841663\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text>",
      "kutu": {
       "x": 150,
       "y": 123.81,
       "w": 700,
       "h": 506.19
      }
     }
    }
   ]
  },
  {
   "id": "2026-H48-mat",
   "hafta": "2026-H48",
   "tur": "matematik",
   "baslik": "Ekok eksi ebob",
   "seviye": "Lise",
   "konu": [
    "Sayılar",
    "Ebob-ekok"
   ],
   "zorluk": 3,
   "baslangic": "2026-11-23",
   "cozumTarihi": "2026-11-29",
   "metin": "a ve b pozitif tam sayılar olmak üzere ekok(a, b) − ebob(a, b) = 2026 olsun. Burada ekok(a, b), a ile b'nin en küçük ortak katı; ebob(a, b) ise en büyük ortak bölenidir. a &lt; b koşulunu sağlayan kaç tane (a, b) ikilisi vardır? (Örneğin (2, 2028) böyle bir ikilidir: ebob = 2, ekok = 2028 ve 2028 − 2 = 2026.)",
   "ipuclari": [
    "ebob(a, b) = d diyelim ve a = d·x, b = d·y yazalım. x ile y arasında nasıl bir ilişki vardır? ekok(a, b)'yi d, x ve y cinsinden yaz.",
    "ekok(a, b) = d·x·y olur, yani d(xy − 1) = 2026. Demek ki d, 2026'nın bir bölenidir. 2026 = 2 · 1013 ve 1013 asaldır; d için dört durum vardır.",
    "Her d için xy = 2026/d + 1 sayısını, aralarında asal ve x &lt; y olan iki çarpana kaç türlü ayırabileceğini say. Birbirinden farklı k tane asal böleni olan bir sayı, aralarında asal iki çarpana (sırasız) kaç türlü ayrılır? 2027'nin asal olup olmadığını da kontrol et."
   ],
   "birim": "",
   "esin": "TÜBİTAK Lise 1. aşama sayılar teorisi (ebob-ekok) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cevapOzet": "a23275d05ca97ab889f93fface5171fdd2c6b2b1b292ca183af36022f9c15ef0",
   "cozum": "<p><b>1. Ebob'u dışarı al.</b> ebob(a, b) = d diyelim ve a = d·x, b = d·y yazalım. Burada x ile y <b>aralarında asaldır</b> (ortak bir böleni olsaydı d en büyük ortak bölen olamazdı) ve a &lt; b olduğundan x &lt; y. Aralarında asal sayılar için ekok(x, y) = xy olduğundan <b>ekok(a, b) = d·x·y</b>.</p>\n<p><b>2. Denklem.</b> ekok(a, b) − ebob(a, b) = d·xy − d = d(xy − 1) = 2026. Demek ki d, 2026'nın bir bölenidir. 2026 = 2 · 1013 ve 1013 asal olduğundan d ∈ {1, 2, 1013, 2026} ve her durumda <b>xy = 2026/d + 1</b>:</p>\n<p>d = 1 → xy = 2027 · d = 2 → xy = 1014 · d = 1013 → xy = 3 · d = 2026 → xy = 2.</p>\n<p><b>3. Aralarında asal çarpanlara ayırma.</b> Bir N sayısını x &lt; y olmak üzere aralarında asal iki çarpana ayırırken N'nin her asal kuvveti bütünüyle ya x'e ya y'ye gider. N'nin birbirinden farklı k asal böleni varsa 2<sup>k</sup> sıralı ayrım, yani N &gt; 1 için <b>2<sup>k − 1</sup></b> tane x &lt; y ayrımı vardır.</p>\n<p>• 2027 asaldır (√2027 &lt; 46 ve 45'e kadar hiçbir asal 2027'yi bölmez): k = 1, <b>1</b> ayrım → (a, b) = (1, 2027).</p>\n<p>• 1014 = 2 · 3 · 13<sup>2</sup>: k = 3, <b>4</b> ayrım: (x, y) = (1, 1014), (2, 507), (3, 338), (6, 169) → (a, b) = (2, 2028), (4, 1014), (6, 676), (12, 338).</p>\n<p>• 3: <b>1</b> ayrım → (1013, 3039). • 2: <b>1</b> ayrım → (2026, 4052).</p>\n<p><b>4. Sonuç.</b> 1 + 4 + 1 + 1 = <b>7</b> ikili vardır. (Kontrol: (6, 676) için ebob = 2, ekok = 2028.)</p>\n<p><i>Bir adım ileri:</i> Aynı soruyu ekok(a, b) + ebob(a, b) = 2026 için çöz. Bu kez d(xy + 1) = 2026 olur; xy = 2025, 1012, 1, 0 durumlarından hangileri işe yarar? (Cevap: 2025 = 3<sup>4</sup>·5<sup>2</sup> → 2 ikili, 1012 = 2<sup>2</sup>·11·23 → 4 ikili; xy = 1 ise a = b olur. Toplam 6.)</p>",
   "cevapAcik": "7"
  },
  {
   "id": "2026-H48-geo",
   "hafta": "2026-H48",
   "tur": "geometri",
   "baslik": "Çevrel çember ve iç merkez",
   "seviye": "Lise",
   "konu": [
    "Geometri",
    "Üçgen merkezleri",
    "Çember"
   ],
   "zorluk": 3,
   "baslangic": "2026-11-23",
   "cozumTarihi": "2026-11-29",
   "metin": "ABC üçgeninde m(BAC) = 120°, |AB| = 7 ve |AC| = 8 olsun. I noktası ABC üçgeninin iç teğet çemberinin merkezi, O noktası da çevrel çemberinin merkezidir. AI doğrusu ABC üçgeninin çevrel çemberini ikinci kez D noktasında kessin. Buna göre |DI| = x kaç birimdir?",
   "ipuclari": [
    "AI, A açısının açıortayıdır: m(BAD) = m(DAC) = 60°. Çevrel çemberde aynı yayı gören çevre açılarını kullanarak D'nin B ve C noktalarına uzaklıklarını incele.",
    "[DB] ve [DC]'yi çiz: m(DBC) = m(DAC) ve m(DCB) = m(DAB) olur. BDC nasıl bir üçgendir? |BC|'yi bulmak için B'den CA doğrusuna bir dik in ve Pisagor teoremini kullan.",
    "[BI]'yı çiz; BI de bir açıortaydır. DBI üçgeninde m(DBI) ve m(DIB) açılarını 60° ve m(ABC)/2 cinsinden yaz (m(DIB), ABI üçgeninin bir dış açısıdır). Bu üçgen hakkında ne söyleyebilirsin?"
   ],
   "cevapMetin": "13",
   "birim": "",
   "sekil": {
    "nesne": [
     {
      "id": "A",
      "tur": "nokta",
      "ad": "A",
      "x": 478.08,
      "y": 85
     },
     {
      "id": "B",
      "tur": "nokta",
      "ad": "B",
      "x": 253,
      "y": 226.76
     },
     {
      "id": "C",
      "tur": "nokta",
      "ad": "C",
      "x": 747,
      "y": 226.76
     },
     {
      "id": "O",
      "tur": "nokta",
      "ad": "O",
      "x": 500,
      "y": 369.37,
      "etiket": [
       1,
       0
      ]
     },
     {
      "id": "I",
      "tur": "nokta",
      "ad": "I",
      "x": 481,
      "y": 160.94,
      "etiket": [
       1,
       0.7
      ]
     },
     {
      "id": "D",
      "tur": "nokta",
      "ad": "D",
      "x": 500,
      "y": 654.58
     },
     {
      "id": "AB",
      "tur": "parca",
      "p": "A",
      "q": "B"
     },
     {
      "id": "BC",
      "tur": "parca",
      "p": "B",
      "q": "C"
     },
     {
      "id": "AC",
      "tur": "parca",
      "p": "A",
      "q": "C"
     },
     {
      "id": "AD",
      "tur": "parca",
      "p": "A",
      "q": "D"
     },
     {
      "id": "cem",
      "tur": "cember",
      "m": "O",
      "p": "A"
     },
     {
      "id": "aA1",
      "tur": "aci",
      "a": "B",
      "v": "A",
      "c": "I",
      "metin": "60"
     },
     {
      "id": "aA2",
      "tur": "aci",
      "a": "I",
      "v": "A",
      "c": "C",
      "metin": "60"
     },
     {
      "id": "uAB",
      "tur": "uz",
      "a": "A",
      "b": "B",
      "metin": "7"
     },
     {
      "id": "uAC",
      "tur": "uz",
      "a": "A",
      "b": "C",
      "metin": "8"
     },
     {
      "id": "uDI",
      "tur": "uz",
      "a": "D",
      "b": "I",
      "metin": "x"
     }
    ],
    "olcek": 38,
    "uyduruldu": true
   },
   "esin": "TÜBİTAK Lise 1. aşama geometri (üçgen merkezleri, çember) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cozum": "<p><b>1. Ek çizim: B'den dik, |BC|'yi bul.</b> B'den CA doğrusuna dik inelim; ayak H, [CA]'nın A tarafındaki uzantısında olur. m(BAH) = 180° − 120° = 60° olduğundan BHA bir 30°-60°-90° üçgenidir: |AH| = 7/2 ve |BH| = 7√3/2. BHC dik üçgeninde |CH| = 8 + 7/2 = 23/2 olduğundan</p>\n<p>|BC|<sup>2</sup> = (23/2)<sup>2</sup> + (7√3/2)<sup>2</sup> = 529/4 + 147/4 = 676/4 = 169, yani <b>|BC| = 13</b>.</p>\n<p><b>2. Ek çizim: [DB] ve [DC]. Eşkenar üçgen.</b> AI, A açısının açıortayıdır: m(BAD) = m(DAC) = 60°. Çevrel çemberde aynı yayı gören çevre açıları eşittir: m(DBC) = m(DAC) = 60° (DC yayı) ve m(DCB) = m(DAB) = 60° (DB yayı). Öyleyse BDC <b>eşkenar üçgendir</b> ve |DB| = |DC| = |BC| = 13.</p>\n<p><b>3. Ek çizim: [BI]. İkizkenar DBI.</b> I iç teğet çemberin merkezi olduğundan BI de B açısının açıortayıdır; m(ABI) = m(IBC) = β diyelim. Bir yanda m(DBI) = m(DBC) + m(CBI) = 60° + β. Öte yanda m(DIB), ABI üçgeninin I köşesindeki dış açısıdır: m(DIB) = m(BAI) + m(ABI) = 60° + β. İki açı eşit, yani DBI ikizkenar ve <b>|DI| = |DB|</b>.</p>\n<p><b>4. Sonuç.</b> x = |DI| = |DB| = |BC| = <b>13</b>.</p>\n<p><i>Başka bir yol (kosinüs teoremi ve iç teğet):</i> |BC|<sup>2</sup> = 7<sup>2</sup> + 8<sup>2</sup> − 2·7·8·cos 120° = 169. A'dan iç teğet çembere teğet uzunluğu (7 + 8 − 13)/2 = 1 ve m(IAB) = 60° olduğundan |AI| = 1 / cos 60° = 2. ABDC kirişler dörtgeninde Batlamyus teoremi: |AD|·13 = 7·|DC| + 8·|DB| = 15·13, yani |AD| = 15 ve |DI| = 15 − 2 = 13.</p>\n<p><i>Bir adım ileri:</i> 3. adımdaki eşitlik her üçgende geçerlidir: AI doğrusunun çevrel çemberi kestiği D noktası için <b>|DB| = |DI| = |DC|</b> (B, I, C noktaları merkezi D olan bir çember üzerindedir). Bunu A açısı 120° değilken de gösterebilir misin? Bu soruda |AD| kaçtır? (Cevap: 15.)</p>",
   "cevapAcik": "13",
   "svg": {
    "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><circle cx=\"500\" cy=\"369.37\" r=\"285.2135748873114\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.5\"/><line x1=\"478.08\" y1=\"85\" x2=\"253\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"253\" y1=\"226.76\" x2=\"747\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"747\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"500\" y2=\"654.58\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M449.3105597227863 103.11958349785769 A34 34 0 0 0 479.3863825125836 118.97489315260339\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"451.9647619246817\" y=\"134.53780718067208\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><path d=\"M479.3863825125836 118.97489315260339 A34 34 0 0 0 508.15692653158703 100.85492006960351\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"507.9236595350175\" y=\"132.38518740659316\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><text x=\"354.8814214718484\" y=\"138.95679983693313\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">7</text><text x=\"621.866423570355\" y=\"138.18769027553702\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">8</text><text x=\"470.5147980436259\" y=\"408.52922218047786\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><circle cx=\"478.08\" cy=\"85\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"476.5908330132864\" y=\"65.0555175127134\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"253\" cy=\"226.76\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"233.60534756819112\" y=\"221.87661418180681\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"747\" cy=\"226.76\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"766.4554044334136\" y=\"222.1245670825361\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"500\" cy=\"369.37\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"520\" y=\"369.37\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">O</text><circle cx=\"481\" cy=\"160.94\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"497.38463841038083\" y=\"172.40924688726656\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">I</text><circle cx=\"500\" cy=\"654.58\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.3712490946143\" y=\"674.5765540558805\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text>",
    "kutu": {
     "x": 183,
     "y": 15,
     "w": 634,
     "h": 709.58
    }
   },
   "adimlar": [
    {
     "baslik": "Ek çizim: B'den dik",
     "metin": "<p>Önce |BC|'yi bulalım. B'den CA doğrusuna dik inelim; ayak <b>H</b>, [CA]'nın A tarafındaki uzantısında olur. m(BAH) = 180° − 120° = 60° olduğundan BHA bir 30°-60°-90° üçgenidir: |AH| = 7/2 ve |BH| = 7√3/2.</p><p>BHC dik üçgeninde |CH| = 8 + 7/2 = 23/2 ve |BC|² = (23/2)² + (7√3/2)² = 529/4 + 147/4 = 169, yani <b>|BC| = 13</b>.</p>",
     "ekle": [
      {
       "id": "H",
       "tur": "nokta",
       "ad": "H",
       "uzerinde": "AC",
       "t": -0.4375
      },
      {
       "id": "AH",
       "tur": "parca",
       "p": "A",
       "q": "H"
      },
      {
       "id": "BH",
       "tur": "parca",
       "p": "B",
       "q": "H"
      },
      {
       "id": "n_BHA",
       "tur": "aci",
       "a": "B",
       "v": "H",
       "c": "A",
       "metin": "90"
      },
      {
       "id": "n_BAH",
       "tur": "aci",
       "a": "B",
       "v": "A",
       "c": "H",
       "metin": "60"
      },
      {
       "id": "uBC",
       "tur": "uz",
       "a": "B",
       "b": "C",
       "metin": "13"
      }
     ],
     "vurgu": [
      "AH",
      "BH"
     ],
     "bolge": [
      [
       "B",
       "H",
       "C"
      ]
     ],
     "gizle": [
      "uDI",
      "aA1",
      "aA2"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"253,226.76 360.4275,22.98000000000001 747,226.76\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><circle cx=\"500\" cy=\"369.37\" r=\"285.2135748873114\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.5\"/><line x1=\"478.08\" y1=\"85\" x2=\"253\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"253\" y1=\"226.76\" x2=\"747\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"747\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"500\" y2=\"654.58\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"360.4275\" y2=\"22.98000000000001\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"253\" y1=\"226.76\" x2=\"360.4275\" y2=\"22.980000000000018\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><text x=\"354.8814214718484\" y=\"138.95679983693313\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">7</text><text x=\"621.866423570355\" y=\"138.18769027553702\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">8</text><path d=\"M352.9660477696135 37.13368258135176 L367.11989554918387 44.59482143763577 L374.58134777957036 30.44113885628402\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M444.23359967386625 106.31715705630316 A40 40 0 0 1 442.6953805510741 66.34715285928998\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"416.1258614348767\" y=\"87.38426396472862\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><text x=\"500\" y=\"206.76\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">13</text><circle cx=\"478.08\" cy=\"85\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"476.5908330132864\" y=\"65.0555175127134\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"253\" cy=\"226.76\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"233.60534756819112\" y=\"221.87661418180681\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"747\" cy=\"226.76\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"766.4554044334136\" y=\"222.1245670825361\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"500\" cy=\"369.37\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"520\" y=\"369.37\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">O</text><circle cx=\"481\" cy=\"160.94\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"497.38463841038083\" y=\"172.40924688726656\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">I</text><circle cx=\"500\" cy=\"654.58\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.3712490946143\" y=\"674.5765540558805\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"360.4275\" cy=\"22.98000000000001\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"351.4494289971698\" y=\"5.1083956772723305\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">H</text>",
      "kutu": {
       "x": 183,
       "y": -47.01999999999999,
       "w": 634,
       "h": 771.6
      }
     }
    },
    {
     "baslik": "Ek çizim: [DB] ve [DC]",
     "metin": "<p>AI, A açısının açıortayıdır: m(BAD) = m(DAC) = <b>60°</b>. [DB] ve [DC]'yi çizelim. Aynı yayı gören çevre açıları eşittir: m(DBC) = m(DAC) = 60° (DC yayı) ve m(DCB) = m(DAB) = 60° (DB yayı).</p><p>Demek ki BDC <b>eşkenar üçgendir</b>: |DB| = |DC| = |BC| = <b>13</b>.</p>",
     "ekle": [
      {
       "id": "DB",
       "tur": "parca",
       "p": "D",
       "q": "B"
      },
      {
       "id": "DC",
       "tur": "parca",
       "p": "D",
       "q": "C"
      },
      {
       "id": "n_DBC",
       "tur": "aci",
       "a": "D",
       "v": "B",
       "c": "C",
       "metin": "60"
      },
      {
       "id": "n_DCB",
       "tur": "aci",
       "a": "B",
       "v": "C",
       "c": "D",
       "metin": "60"
      }
     ],
     "vurgu": [
      "DB",
      "DC",
      "aA1",
      "aA2"
     ],
     "bolge": [
      [
       "B",
       "D",
       "C"
      ]
     ],
     "gizle": [
      "uDI",
      "n_BHA",
      "n_BAH",
      "uAB",
      "uAC"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"253,226.76 500,654.58 747,226.76\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><circle cx=\"500\" cy=\"369.37\" r=\"285.2135748873114\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.5\"/><line x1=\"478.08\" y1=\"85\" x2=\"253\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"253\" y1=\"226.76\" x2=\"747\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"747\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"500\" y2=\"654.58\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"360.4275\" y2=\"22.98000000000001\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"253\" y1=\"226.76\" x2=\"360.4275\" y2=\"22.980000000000018\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"500\" y1=\"654.58\" x2=\"253\" y2=\"226.76\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"654.58\" x2=\"747\" y2=\"226.76\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M449.3105597227863 103.11958349785769 A34 34 0 0 0 479.3863825125836 118.97489315260339\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"451.9647619246817\" y=\"134.53780718067208\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><path d=\"M479.3863825125836 118.97489315260339 A34 34 0 0 0 508.15692653158703 100.85492006960351\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"507.9236595350175\" y=\"132.38518740659316\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><text x=\"500\" y=\"206.76\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">13</text><path d=\"M272.9998790189476 261.4010859995391 A40 40 0 0 0 293 226.76\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"306.69352090206445\" y=\"257.76009376017385\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><path d=\"M707 226.76 A40 40 0 0 0 727.0001209810524 261.4010859995391\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"693.3064790979356\" y=\"257.76009376017385\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><circle cx=\"478.08\" cy=\"85\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"476.5908330132864\" y=\"65.0555175127134\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"253\" cy=\"226.76\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"233.60534756819112\" y=\"221.87661418180681\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"747\" cy=\"226.76\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"766.4554044334136\" y=\"222.1245670825361\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"500\" cy=\"369.37\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"520\" y=\"369.37\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">O</text><circle cx=\"481\" cy=\"160.94\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"497.38463841038083\" y=\"172.40924688726656\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">I</text><circle cx=\"500\" cy=\"654.58\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.3712490946143\" y=\"674.5765540558805\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"360.4275\" cy=\"22.98000000000001\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"351.4494289971698\" y=\"5.1083956772723305\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">H</text>",
      "kutu": {
       "x": 183,
       "y": -47.01999999999999,
       "w": 634,
       "h": 771.6
      }
     }
    },
    {
     "baslik": "[BI] ve ikizkenar DBI",
     "metin": "<p>[BI]'yı çizelim; BI, B açısının açıortayıdır. m(ABC) = 2β diyelim: m(ABI) = m(IBC) = β.</p><p>m(DBI) = m(DBC) + m(CBI) = 60° + β. m(DIB) ise ABI üçgeninin dış açısıdır: m(DIB) = m(BAI) + m(ABI) = 60° + β. İki açı eşit olduğundan DBI <b>ikizkenardır</b>: <b>|DI| = |DB|</b>.</p>",
     "ekle": [
      {
       "id": "BI",
       "tur": "parca",
       "p": "B",
       "q": "I"
      },
      {
       "id": "y_ABI",
       "tur": "yay",
       "a": "A",
       "v": "B",
       "c": "I",
       "n": 1
      },
      {
       "id": "y_IBC",
       "tur": "yay",
       "a": "I",
       "v": "B",
       "c": "C",
       "n": 1
      }
     ],
     "vurgu": [
      "BI",
      "DB",
      "AD"
     ],
     "bolge": [
      [
       "D",
       "B",
       "I"
      ]
     ],
     "gizle": [
      "uDI",
      "aA2",
      "n_BHA",
      "n_BAH",
      "uAB",
      "uAC",
      "n_DCB",
      "uBC",
      "n_DBC"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"500,654.58 253,226.76 481,160.94\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><circle cx=\"500\" cy=\"369.37\" r=\"285.2135748873114\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.5\"/><line x1=\"478.08\" y1=\"85\" x2=\"253\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"253\" y1=\"226.76\" x2=\"747\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"747\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"500\" y2=\"654.58\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"360.4275\" y2=\"22.98000000000001\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"253\" y1=\"226.76\" x2=\"360.4275\" y2=\"22.980000000000018\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"500\" y1=\"654.58\" x2=\"253\" y2=\"226.76\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"654.58\" x2=\"747\" y2=\"226.76\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"253\" y1=\"226.76\" x2=\"481\" y2=\"160.94\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M273.3078401956802 213.96970576621808 A24 24 0 0 1 276.0583983813642 220.10340446727457\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M276.0583983813642 220.10340446727457 A24 24 0 0 1 277 226.76\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M449.3105597227863 103.11958349785769 A34 34 0 0 0 479.3863825125836 118.97489315260339\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"451.9647619246817\" y=\"134.53780718067208\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><circle cx=\"478.08\" cy=\"85\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"476.5908330132864\" y=\"65.0555175127134\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"253\" cy=\"226.76\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"233.60534756819112\" y=\"221.87661418180681\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"747\" cy=\"226.76\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"766.4554044334136\" y=\"222.1245670825361\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"500\" cy=\"369.37\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"520\" y=\"369.37\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">O</text><circle cx=\"481\" cy=\"160.94\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"497.38463841038083\" y=\"172.40924688726656\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">I</text><circle cx=\"500\" cy=\"654.58\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.3712490946143\" y=\"674.5765540558805\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"360.4275\" cy=\"22.98000000000001\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"351.4494289971698\" y=\"5.1083956772723305\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">H</text>",
      "kutu": {
       "x": 183,
       "y": -47.01999999999999,
       "w": 634,
       "h": 771.6
      }
     }
    },
    {
     "baslik": "Sonuç",
     "metin": "<p>|DI| = |DB| = |BC| = 13, yani <b>x = 13</b>.</p><p>Aynı yoldan |DC| = |DI| de çıkar: B, I ve C noktaları, merkezi D olan aynı çember üzerindedir.</p>",
     "ekle": [
      {
       "id": "n_x",
       "tur": "uz",
       "a": "D",
       "b": "I",
       "metin": "13"
      }
     ],
     "vurgu": [
      "DB",
      "DC",
      "AD"
     ],
     "bolge": [
      [
       "D",
       "B",
       "I"
      ],
      [
       "D",
       "I",
       "C"
      ]
     ],
     "gizle": [
      "uDI",
      "aA1",
      "aA2",
      "n_BHA",
      "n_BAH",
      "uAB",
      "uAC",
      "n_DCB",
      "n_DBC",
      "y_ABI",
      "y_IBC",
      "uBC"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"500,654.58 253,226.76 481,160.94\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"500,654.58 481,160.94 747,226.76\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><circle cx=\"500\" cy=\"369.37\" r=\"285.2135748873114\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.5\"/><line x1=\"478.08\" y1=\"85\" x2=\"253\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"253\" y1=\"226.76\" x2=\"747\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"747\" y2=\"226.76\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"500\" y2=\"654.58\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"478.08\" y1=\"85\" x2=\"360.4275\" y2=\"22.98000000000001\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"253\" y1=\"226.76\" x2=\"360.4275\" y2=\"22.980000000000018\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"500\" y1=\"654.58\" x2=\"253\" y2=\"226.76\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"654.58\" x2=\"747\" y2=\"226.76\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"253\" y1=\"226.76\" x2=\"481\" y2=\"160.94\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><text x=\"470.5147980436259\" y=\"408.52922218047786\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">13</text><circle cx=\"478.08\" cy=\"85\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"476.5908330132864\" y=\"65.0555175127134\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"253\" cy=\"226.76\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"233.60534756819112\" y=\"221.87661418180681\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"747\" cy=\"226.76\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"766.4554044334136\" y=\"222.1245670825361\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"500\" cy=\"369.37\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"520\" y=\"369.37\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">O</text><circle cx=\"481\" cy=\"160.94\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"497.38463841038083\" y=\"172.40924688726656\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">I</text><circle cx=\"500\" cy=\"654.58\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.3712490946143\" y=\"674.5765540558805\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"360.4275\" cy=\"22.98000000000001\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"351.4494289971698\" y=\"5.1083956772723305\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">H</text>",
      "kutu": {
       "x": 183,
       "y": -47.01999999999999,
       "w": 634,
       "h": 771.6
      }
     }
    }
   ]
  },
  {
   "id": "2026-H47-mat",
   "hafta": "2026-H47",
   "tur": "matematik",
   "baslik": "Bir, üç ya da dört taş",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Kombinatorik",
    "Oyun"
   ],
   "zorluk": 2,
   "baslangic": "2026-11-16",
   "cozumTarihi": "2026-11-22",
   "metin": "Masada n tane taş vardır. Aslı ile Zehra, Aslı başlamak üzere sırayla hamle yapıyor. Her hamlede oyuncu masadan 1, 3 ya da 4 taş alır (masada yeterince taş varsa). Son taşı alan oyuncu kazanır. Örneğin n = 2 ise Aslı yalnızca 1 taş alabilir, Zehra kalan taşı alıp kazanır.<br>1 ≤ n ≤ 2026 olmak üzere, Aslı nasıl oynarsa oynasın <b>Zehra'nın kazanmayı garanti edebildiği</b> kaç tane n değeri vardır?",
   "ipuclari": [
    "Küçük n değerlerinden başla. Bir taş sayısına, sırası gelen oyuncu için <i>kaybettiren konum</i> diyelim: oradan yapılan her hamle rakibe kazandıran bir konum bırakıyorsa. 0 taş kaybettiren bir konumdur.",
    "n = 0, 1, 2, …, 14 için her konumu “kazandıran” ya da “kaybettiren” diye işaretle. Bir konum, ondan 1, 3 ya da 4 eksiği arasında kaybettiren bir konum varsa kazandırandır. Kaybettiren konumlar düzenli bir aralıkla tekrar ediyor mu?",
    "Kaybettiren konumların 7'ye bölümünden kalanlarına bak. Bu kalanlara sahip bir konumdan yapılan her hamlenin rakibi kazandıran konuma götürdüğünü ve öteki her kalandan bu kalanlara bir hamlede gidilebildiğini kontrol et; sonra 1 ile 2026 arasında say."
   ],
   "birim": "",
   "esin": "TÜBİTAK Ortaokul 1. aşama Aslı–Zehra oyunları tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cevapOzet": "3a97c2f1cd2cb2d87435a6a60fdf9da609137926b0962961105805f5276af3f2",
   "cozum": "<p><b>1. Kazandıran ve kaybettiren konumlar.</b> Sırası gelen oyuncunun önündeki taş sayısına <i>konum</i> diyelim. Bir konumdan yapılabilen her hamle rakibe kazandıran bir konum bırakıyorsa bu konum <b>kaybettiren</b> (K), en az bir hamle rakibe kaybettiren bir konum bırakıyorsa <b>kazandıran</b> (Z) konumdur. 0 taş K'dir: sırası gelen oyuncu hamle yapamaz, son taşı rakibi almıştır.</p>\n<p><b>2. Tablo.</b> n'den n − 1, n − 3, n − 4 konumlarına gidilebilir:</p>\n<p>n = 0 K · 1 Z (1 al → 0) · 2 K (yalnızca 1 → 1 Z) · 3 Z (3 al → 0) · 4 Z (4 al → 0) · 5 Z (3 al → 2) · 6 Z (4 al → 2) · 7 K (6, 4, 3'ün hepsi Z) · 8 Z (1 al → 7) · 9 K (8, 6, 5 hepsi Z) · 10 Z (3 al → 7) · 11 Z (4 al → 7) · 12 Z (3 al → 9) · 13 Z (4 al → 9) · 14 K …</p>\n<p>K konumları 0, 2, 7, 9, 14, 16, … biçiminde ilerliyor: <b>7'ye bölümünden kalanı 0 ya da 2 olan sayılar</b>.</p>\n<p><b>3. Neden hep böyle?</b> İki şeyi göstermek yeter. (i) Kalanı 0 ya da 2 olan bir konumdan 1, 3 ya da 4 taş alınınca kalan 0 → 6, 4, 3 ve 2 → 1, 6, 5 olur; hiçbiri 0 ya da 2 değildir. (ii) Öteki her kalandan bir hamlede 0 ya da 2'ye gidilir: 1 → 1 al, 3 → 1 al ya da 3 al, 4 → 4 al, 5 → 3 al, 6 → 4 al. Böylece Zehra, her seferinde Aslı'ya kalanı 0 ya da 2 olan bir konum bırakır; Aslı ise bunu bozmak zorundadır. Taşlar azaldığından son taşı Zehra alır. Tersine, n'nin kalanı 1, 3, 4, 5, 6 ise Aslı ilk hamlede aynı stratejiyle kazanır.</p>\n<p><b>4. Sayma.</b> Zehra'nın kazandığı n'ler, 7'ye bölümünden kalanı 0 ya da 2 olan sayılardır. 2026 = 7 · 289 + 3. Kalanı 0 olanlar 7, 14, …, 2023: <b>289</b> tane. Kalanı 2 olanlar 2, 9, …, 2025: <b>290</b> tane. Toplam 289 + 290 = <b>579</b>.</p>\n<p><i>Bir adım ileri:</i> Kurallar “1, 3 ya da 4 taş” yerine “1, 2 ya da 4 taş” olsaydı kaybettiren konumlar hangi sayılar olurdu? (İpucu: bu kez kaybettiren konumlar 3'ün katlarıdır; nedenini 1 ve 4'ün 3'e bölümünden kalanlarıyla açıkla.) Bu durumda 1 ≤ n ≤ 2026 aralığında Zehra kaç n için kazanır? (Cevap: 675.)</p>",
   "cevapAcik": "579"
  },
  {
   "id": "2026-H47-geo",
   "hafta": "2026-H47",
   "tur": "geometri",
   "baslik": "Karede kesişen iki doğru",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Geometri",
    "Benzerlik",
    "Alan"
   ],
   "zorluk": 2,
   "baslangic": "2026-11-16",
   "cozumTarihi": "2026-11-22",
   "metin": "ABCD, bir kenarının uzunluğu 12 olan bir kare olsun. E noktası [BC] kenarının orta noktası, F noktası [CD] kenarı üzerinde ve |CF| = 3 olsun. AE ∩ BF = {G} olduğuna göre ABG üçgeninin alanı kaç birimkaredir?",
   "ipuclari": [
    "ABG ve ABF üçgenleri aynı [AB] tabanını paylaşır. ABF üçgeninin alanını bulmak kolay; asıl soru G'nin [BF] üzerinde nerede olduğu.",
    "alan(ABG) / alan(ABF) = |BG| / |BF| olur. Öyleyse |BG| : |GF| oranını bulmak yeter. Bunun için G'de birleşen ve kenarları paralel olan iki üçgen (bir “kum saati”) ara.",
    "AE doğrusunu E'nin ötesine uzat ve DC doğrusuyla K noktasında kestir. E orta nokta olduğundan ABE ile KCE üçgenleri eştir; |CK| kaçtır? Sonra AB ∥ FK kullanarak GAB ve GKF üçgenlerinin benzerliğini yaz."
   ],
   "cevapMetin": "32",
   "birim": "",
   "sekil": {
    "nesne": [
     {
      "id": "A",
      "tur": "nokta",
      "ad": "A",
      "x": 80,
      "y": 600
     },
     {
      "id": "B",
      "tur": "nokta",
      "ad": "B",
      "x": 500,
      "y": 600
     },
     {
      "id": "C",
      "tur": "nokta",
      "ad": "C",
      "x": 500,
      "y": 180
     },
     {
      "id": "D",
      "tur": "nokta",
      "ad": "D",
      "x": 80,
      "y": 180
     },
     {
      "id": "AB",
      "tur": "parca",
      "p": "A",
      "q": "B"
     },
     {
      "id": "BC",
      "tur": "parca",
      "p": "B",
      "q": "C"
     },
     {
      "id": "CD",
      "tur": "parca",
      "p": "C",
      "q": "D"
     },
     {
      "id": "DA",
      "tur": "parca",
      "p": "D",
      "q": "A"
     },
     {
      "id": "E",
      "tur": "nokta",
      "ad": "E",
      "turet": "orta",
      "a": "B",
      "b": "C"
     },
     {
      "id": "F",
      "tur": "nokta",
      "ad": "F",
      "uzerinde": "CD",
      "t": 0.25
     },
     {
      "id": "AE",
      "tur": "parca",
      "p": "A",
      "q": "E"
     },
     {
      "id": "BF",
      "tur": "parca",
      "p": "B",
      "q": "F"
     },
     {
      "id": "G",
      "tur": "nokta",
      "ad": "G",
      "turet": "kesisim",
      "a": "AE",
      "b": "BF",
      "i": 0
     },
     {
      "id": "cBE",
      "tur": "centik",
      "a": "B",
      "b": "E",
      "n": 1
     },
     {
      "id": "cEC",
      "tur": "centik",
      "a": "E",
      "b": "C",
      "n": 1
     },
     {
      "id": "uAB",
      "tur": "uz",
      "a": "A",
      "b": "B",
      "metin": "12"
     },
     {
      "id": "uCF",
      "tur": "uz",
      "a": "C",
      "b": "F",
      "metin": "3"
     },
     {
      "id": "aABC",
      "tur": "aci",
      "a": "A",
      "v": "B",
      "c": "C",
      "metin": "90"
     }
    ],
    "olcek": 35,
    "uyduruldu": true
   },
   "esin": "TÜBİTAK Ortaokul 1. aşama geometri (oran-alan, ek çizim) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cozum": "<p><b>1. Alanı orana çevir.</b> ABG ve ABF üçgenleri A köşesini paylaşır ve tabanları [BG] ile [BF] aynı doğru üzerindedir; A'dan bu doğruya olan yükseklik ortaktır. Bu yüzden alan(ABG) / alan(ABF) = |BG| / |BF|. F, [CD] üzerinde olduğundan F'nin AB'ye uzaklığı karenin kenarıdır: alan(ABF) = 12 · 12 / 2 = <b>72</b>. Geriye G'nin [BF]'yi hangi oranda böldüğünü bulmak kalıyor.</p>\n<p><b>2. Ek çizim: AE'yi uzat.</b> AE doğrusunu E'nin ötesine uzatalım ve DC doğrusuyla kesiştiği noktaya K diyelim. ABE ve KCE üçgenlerinde |BE| = |EC| (E orta nokta), s(AEB) = s(KEC) (ters açılar), s(ABE) = s(KCE) = 90°. Açı-kenar-açı eşliğinden ABE ≅ KCE, yani <b>|CK| = |AB| = 12</b>.</p>\n<p><b>3. Kum saati.</b> AB ve FK karenin karşılıklı kenarlarının doğruları üzerindedir, yani AB ∥ FK. İç ters açılardan s(GAB) = s(GKF) ve s(GBA) = s(GFK); GAB ve GKF üçgenleri benzerdir. |FK| = |FC| + |CK| = 3 + 12 = 15 olduğundan</p>\n<p>|BG| / |GF| = |AB| / |FK| = 12 / 15 = 4 / 5, yani |BG| / |BF| = 4 / 9.</p>\n<p><b>4. Sonuç.</b> alan(ABG) = 72 · 4 / 9 = <b>32</b>.</p>\n<p><i>Başka bir yol (koordinat):</i> A(0, 0), B(12, 0), C(12, 12), D(0, 12) alalım. E(12, 6), F(9, 12). AE doğrusu y = x/2; BF doğrusu y = −4(x − 12). Kesişim x = 32/3, y = 16/3. ABG üçgeninin yüksekliği 16/3, alanı 12 · (16/3) / 2 = 32.</p>\n<p><i>Bir adım ileri:</i> Kenar a, E yine [BC]'nin orta noktası ve |CF| = c ise aynı ek çizimle |BG| / |BF| = a / (2a + c) bulunur. F = D seçilirse (c = a) oran |BG| / |BD| = 1/3 olur. Bu durumda G'nin ABC üçgeninin <b>ağırlık merkezi</b> olduğunu gösterebilir misin? (İpucu: köşegenlerin kesişim noktası O ise [AE] ve [BO], ABC üçgeninin kenarortaylarıdır.)</p>",
   "cevapAcik": "32",
   "svg": {
    "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"80\" y1=\"600\" x2=\"500\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"600\" x2=\"500\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"180\" x2=\"80\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"180\" x2=\"80\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"600\" x2=\"500\" y2=\"390\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"600\" x2=\"395\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"491\" y1=\"493\" x2=\"509\" y2=\"497\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"491\" y1=\"283\" x2=\"509\" y2=\"287\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"290\" y=\"620\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">12</text><text x=\"447.5\" y=\"160\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><path d=\"M484 600 L484 584 L500 584\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><circle cx=\"80\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"64.76346499906819\" y=\"612.9556165876187\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"500\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"510.2721377190542\" y=\"617.1605124247728\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"500\" cy=\"180\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"512.2289500215153\" y=\"164.17429997215666\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"80\" cy=\"180\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"63.29770327628988\" y=\"168.99848718797537\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"500\" cy=\"390\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"519.6548210466444\" y=\"393.69973102054485\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"395\" cy=\"180\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"398.92232270276367\" y=\"160.3883864861816\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text><circle cx=\"453.3333333333333\" cy=\"413.33333333333337\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"471.031697780973\" y=\"422.6482619899858\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">G</text>",
    "kutu": {
     "x": 10,
     "y": 110,
     "w": 560,
     "h": 560
    }
   },
   "adimlar": [
    {
     "baslik": "Ek çizim: AE'yi uzat",
     "metin": "<p>G'nin [BF] üzerindeki yerini bulmak için paralel kenarlı bir “kum saati” gerekiyor. AE doğrusunu E'nin ötesine uzatalım; DC doğrusunu <b>K</b> noktasında kessin.</p><p>ABE ve KCE üçgenlerinde |BE| = |EC| (E orta nokta), s(AEB) = s(KEC) (ters açılar) ve s(ABE) = s(KCE) = 90°. Açı-kenar-açı eşliğinden ABE ≅ KCE, yani <b>|CK| = |AB| = 12</b>.</p>",
     "ekle": [
      {
       "id": "K",
       "tur": "nokta",
       "ad": "K",
       "uzerinde": "CD",
       "t": -1
      },
      {
       "id": "EK",
       "tur": "parca",
       "p": "E",
       "q": "K"
      },
      {
       "id": "CK",
       "tur": "parca",
       "p": "C",
       "q": "K"
      },
      {
       "id": "n_KCE",
       "tur": "aci",
       "a": "K",
       "v": "C",
       "c": "E",
       "metin": "90"
      },
      {
       "id": "uCK",
       "tur": "uz",
       "a": "C",
       "b": "K",
       "metin": "12"
      }
     ],
     "vurgu": [
      "EK",
      "CK"
     ],
     "bolge": [
      [
       "A",
       "B",
       "E"
      ],
      [
       "K",
       "C",
       "E"
      ]
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"80,600 500,600 500,390\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"920,180 500,180 500,390\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"80\" y1=\"600\" x2=\"500\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"600\" x2=\"500\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"180\" x2=\"80\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"180\" x2=\"80\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"600\" x2=\"500\" y2=\"390\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"600\" x2=\"395\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"390\" x2=\"920\" y2=\"180\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"180\" x2=\"920\" y2=\"180\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"491\" y1=\"493\" x2=\"509\" y2=\"497\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"491\" y1=\"283\" x2=\"509\" y2=\"287\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"290\" y=\"620\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">12</text><text x=\"447.5\" y=\"160\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><path d=\"M484 600 L484 584 L500 584\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M516 180 L516 196 L500 196\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"710\" y=\"160\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">12</text><circle cx=\"80\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"64.76346499906819\" y=\"612.9556165876187\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"500\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"510.2721377190542\" y=\"617.1605124247728\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"500\" cy=\"180\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"512.2289500215153\" y=\"164.17429997215666\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"80\" cy=\"180\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"63.29770327628988\" y=\"168.99848718797537\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"500\" cy=\"390\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"519.6548210466444\" y=\"393.69973102054485\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"395\" cy=\"180\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"398.92232270276367\" y=\"160.3883864861816\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text><circle cx=\"453.3333333333333\" cy=\"413.33333333333337\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"471.031697780973\" y=\"422.6482619899858\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">G</text><circle cx=\"920\" cy=\"180\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"939.0127884922832\" y=\"173.79404529925472\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">K</text>",
      "kutu": {
       "x": 10,
       "y": 110,
       "w": 980,
       "h": 560
      }
     }
    },
    {
     "baslik": "Kum saati benzerliği",
     "metin": "<p>AB ve FK aynı doğrultudadır: ikisi de karenin karşılıklı kenarları üzerinde, yani <b>AB ∥ FK</b>. Bu yüzden s(GAB) = s(GKF) ve s(GBA) = s(GFK) (iç ters açılar), GAB ve GKF üçgenleri <b>benzerdir</b>.</p><p>|FK| = |FC| + |CK| = 3 + 12 = 15. Benzerlik oranı |AB| / |FK| = 12 / 15, yani <b>|BG| : |GF| = 4 : 5</b>.</p>",
     "ekle": [
      {
       "id": "uFK",
       "tur": "uz",
       "a": "F",
       "b": "K",
       "metin": "15"
      }
     ],
     "vurgu": [
      "AB",
      "CK",
      "BF",
      "EK"
     ],
     "bolge": [
      [
       "G",
       "A",
       "B"
      ],
      [
       "G",
       "K",
       "F"
      ]
     ],
     "gizle": [
      "uCK",
      "uCF",
      "n_KCE",
      "aABC"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"453.3333333333333,413.33333333333337 80,600 500,600\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"453.3333333333333,413.33333333333337 920,180 395,180\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"80\" y1=\"600\" x2=\"500\" y2=\"600\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"600\" x2=\"500\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"180\" x2=\"80\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"180\" x2=\"80\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"600\" x2=\"500\" y2=\"390\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"600\" x2=\"395\" y2=\"180\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"390\" x2=\"920\" y2=\"180\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"180\" x2=\"920\" y2=\"180\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"491\" y1=\"493\" x2=\"509\" y2=\"497\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"491\" y1=\"283\" x2=\"509\" y2=\"287\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"290\" y=\"620\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">12</text><text x=\"657.5\" y=\"160\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">15</text><circle cx=\"80\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"64.76346499906819\" y=\"612.9556165876187\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"500\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"510.2721377190542\" y=\"617.1605124247728\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"500\" cy=\"180\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"512.2289500215153\" y=\"164.17429997215666\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"80\" cy=\"180\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"63.29770327628988\" y=\"168.99848718797537\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"500\" cy=\"390\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"519.6548210466444\" y=\"393.69973102054485\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"395\" cy=\"180\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"398.92232270276367\" y=\"160.3883864861816\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text><circle cx=\"453.3333333333333\" cy=\"413.33333333333337\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"471.031697780973\" y=\"422.6482619899858\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">G</text><circle cx=\"920\" cy=\"180\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"939.0127884922832\" y=\"173.79404529925472\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">K</text>",
      "kutu": {
       "x": 10,
       "y": 110,
       "w": 980,
       "h": 560
      }
     }
    },
    {
     "baslik": "ABF üçgeninin alanı",
     "metin": "<p>F, [CD] üzerinde olduğundan F'nin AB doğrusuna uzaklığı karenin kenarına eşittir: F'den AB'ye inen dikmenin ayağı H ise |FH| = 12.</p><p>alan(ABF) = |AB| · |FH| / 2 = 12 · 12 / 2 = <b>72</b>.</p>",
     "ekle": [
      {
       "id": "H",
       "tur": "nokta",
       "ad": "H",
       "uzerinde": "AB",
       "t": 0.75
      },
      {
       "id": "FH",
       "tur": "parca",
       "p": "F",
       "q": "H"
      },
      {
       "id": "n_FHA",
       "tur": "aci",
       "a": "F",
       "v": "H",
       "c": "A",
       "metin": "90"
      },
      {
       "id": "uFH",
       "tur": "uz",
       "a": "H",
       "b": "F",
       "metin": "12"
      }
     ],
     "vurgu": [
      "FH"
     ],
     "bolge": [
      [
       "A",
       "B",
       "F"
      ]
     ],
     "gizle": [
      "uFK",
      "uCK",
      "n_KCE",
      "aABC"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"80,600 500,600 395,180\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"80\" y1=\"600\" x2=\"500\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"600\" x2=\"500\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"180\" x2=\"80\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"180\" x2=\"80\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"600\" x2=\"500\" y2=\"390\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"600\" x2=\"395\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"390\" x2=\"920\" y2=\"180\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"500\" y1=\"180\" x2=\"920\" y2=\"180\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"395\" y1=\"180\" x2=\"395\" y2=\"600\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"491\" y1=\"493\" x2=\"509\" y2=\"497\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"491\" y1=\"283\" x2=\"509\" y2=\"287\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"290\" y=\"620\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">12</text><text x=\"447.5\" y=\"160\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><path d=\"M395 584 L379 584 L379 600\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"415\" y=\"390\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">12</text><circle cx=\"80\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"64.76346499906819\" y=\"612.9556165876187\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"500\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"510.2721377190542\" y=\"617.1605124247728\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"500\" cy=\"180\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"512.2289500215153\" y=\"164.17429997215666\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"80\" cy=\"180\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"63.29770327628988\" y=\"168.99848718797537\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"500\" cy=\"390\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"519.6548210466444\" y=\"393.69973102054485\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"395\" cy=\"180\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"398.92232270276367\" y=\"160.3883864861816\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text><circle cx=\"453.3333333333333\" cy=\"413.33333333333337\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"471.031697780973\" y=\"422.6482619899858\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">G</text><circle cx=\"920\" cy=\"180\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"939.0127884922832\" y=\"173.79404529925472\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">K</text><circle cx=\"395\" cy=\"600\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"398.0620598901751\" y=\"619.7642047456754\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">H</text>",
      "kutu": {
       "x": 10,
       "y": 110,
       "w": 980,
       "h": 560
      }
     }
    },
    {
     "baslik": "Alanı orantıla",
     "metin": "<p>ABG ve ABF üçgenleri A köşesinden aynı yüksekliğe sahiptir ve tabanları aynı [BF] doğrusu üzerindedir, bu yüzden alanları oranı |BG| / |BF| = 4 / 9 olur.</p><p>alan(ABG) = 72 · 4 / 9 = <b>32</b>.</p>",
     "ekle": [],
     "vurgu": [
      "BF",
      "AE"
     ],
     "bolge": [
      [
       "A",
       "B",
       "G"
      ]
     ],
     "gizle": [
      "uFK",
      "uCK",
      "n_KCE",
      "aABC",
      "uFH",
      "n_FHA"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"80,600 500,600 453.3333333333333,413.33333333333337\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"80\" y1=\"600\" x2=\"500\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"600\" x2=\"500\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"180\" x2=\"80\" y2=\"180\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"180\" x2=\"80\" y2=\"600\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"600\" x2=\"500\" y2=\"390\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"600\" x2=\"395\" y2=\"180\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"390\" x2=\"920\" y2=\"180\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"500\" y1=\"180\" x2=\"920\" y2=\"180\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"395\" y1=\"180\" x2=\"395\" y2=\"600\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"491\" y1=\"493\" x2=\"509\" y2=\"497\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"491\" y1=\"283\" x2=\"509\" y2=\"287\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"290\" y=\"620\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">12</text><text x=\"447.5\" y=\"160\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><circle cx=\"80\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"64.76346499906819\" y=\"612.9556165876187\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"500\" cy=\"600\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"510.2721377190542\" y=\"617.1605124247728\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"500\" cy=\"180\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"512.2289500215153\" y=\"164.17429997215666\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"80\" cy=\"180\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"63.29770327628988\" y=\"168.99848718797537\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"500\" cy=\"390\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"519.6548210466444\" y=\"393.69973102054485\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"395\" cy=\"180\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"398.92232270276367\" y=\"160.3883864861816\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text><circle cx=\"453.3333333333333\" cy=\"413.33333333333337\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"471.031697780973\" y=\"422.6482619899858\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">G</text><circle cx=\"920\" cy=\"180\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"939.0127884922832\" y=\"173.79404529925472\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">K</text><circle cx=\"395\" cy=\"600\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"398.0620598901751\" y=\"619.7642047456754\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">H</text>",
      "kutu": {
       "x": 10,
       "y": 110,
       "w": 980,
       "h": 560
      }
     }
    }
   ]
  },
  {
   "id": "2026-H46-mat",
   "hafta": "2026-H46",
   "tur": "matematik",
   "baslik": "Toplamı sıfır olan üç sayı",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Cebir",
    "Özdeşlikler"
   ],
   "zorluk": 2,
   "baslangic": "2026-11-09",
   "cozumTarihi": "2026-11-15",
   "metin": "a, b, c gerçel sayılar olmak üzere a + b + c = 0 ve a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup> = 2026 olsun. Buna göre a<sup>4</sup> + b<sup>4</sup> + c<sup>4</sup> toplamı kaçtır?",
   "ipuclari": [
    "a, b, c sayılarını tek tek bulmaya çalışma; bunun yerine ab + bc + ca gibi simetrik toplamları hesapla. İşe (a + b + c)<sup>2</sup> ifadesini açarak başla.",
    "(a + b + c)<sup>2</sup> = 0 eşitliğinden ab + bc + ca = −1013 çıkar. Şimdi (ab + bc + ca)<sup>2</sup> ifadesini aç: a<sup>2</sup>b<sup>2</sup> + b<sup>2</sup>c<sup>2</sup> + c<sup>2</sup>a<sup>2</sup> toplamının yanında hangi terim kalıyor?",
    "a<sup>4</sup> + b<sup>4</sup> + c<sup>4</sup> = (a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup>)<sup>2</sup> − 2(a<sup>2</sup>b<sup>2</sup> + b<sup>2</sup>c<sup>2</sup> + c<sup>2</sup>a<sup>2</sup>) eşitliğini kullan."
   ],
   "birim": "",
   "esin": "TÜBİTAK Ortaokul 1. aşama cebir (simetrik ifadeler) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cevapOzet": "8f67bc9340a938dabcb4044c280bbcd3aefba04733170f8006334287c4f3932a",
   "cozum": "<p><b>1. İkili çarpımların toplamı.</b> a + b + c = 0 olduğundan (a + b + c)<sup>2</sup> = 0. Açalım: a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup> + 2(ab + bc + ca) = 0, yani 2026 + 2(ab + bc + ca) = 0 ve <b>ab + bc + ca = −1013</b>.</p>\n<p><b>2. Kare çarpımların toplamı.</b> (ab + bc + ca)<sup>2</sup> ifadesini açalım: a<sup>2</sup>b<sup>2</sup> + b<sup>2</sup>c<sup>2</sup> + c<sup>2</sup>a<sup>2</sup> + 2(ab·bc + bc·ca + ca·ab) = a<sup>2</sup>b<sup>2</sup> + b<sup>2</sup>c<sup>2</sup> + c<sup>2</sup>a<sup>2</sup> + 2abc(a + b + c). Son terim a + b + c = 0 yüzünden sıfırdır. Böylece <b>a<sup>2</sup>b<sup>2</sup> + b<sup>2</sup>c<sup>2</sup> + c<sup>2</sup>a<sup>2</sup> = 1013<sup>2</sup></b>.</p>\n<p><b>3. Dördüncü kuvvetler.</b> (a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup>)<sup>2</sup> = a<sup>4</sup> + b<sup>4</sup> + c<sup>4</sup> + 2(a<sup>2</sup>b<sup>2</sup> + b<sup>2</sup>c<sup>2</sup> + c<sup>2</sup>a<sup>2</sup>) olduğundan</p>\n<p>a<sup>4</sup> + b<sup>4</sup> + c<sup>4</sup> = 2026<sup>2</sup> − 2 · 1013<sup>2</sup> = 4 · 1013<sup>2</sup> − 2 · 1013<sup>2</sup> = 2 · 1013<sup>2</sup> = 2 · 1 026 169 = <b>2 052 338</b>.</p>\n<p><i>Böyle sayılar var mı?</i> Evet: örneğin a = √1013, b = −√1013, c = 0 iki koşulu da sağlar; bu üçlü için a<sup>4</sup> + b<sup>4</sup> + c<sup>4</sup> = 2 · 1013<sup>2</sup>. Hesap bize cevabın üçlünün seçiminden bağımsız olduğunu da gösterdi.</p>\n<p><i>Bir adım ileri:</i> a + b + c = 0 ise her zaman a<sup>4</sup> + b<sup>4</sup> + c<sup>4</sup> = (a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup>)<sup>2</sup> / 2 olur. Aynı koşulda a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = 3abc özdeşliğini de kullanarak şunu gösterebilir misin: (a<sup>5</sup> + b<sup>5</sup> + c<sup>5</sup>)/5 = (a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup>)/2 · (a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup>)/3.</p>",
   "cevapAcik": "2052338"
  },
  {
   "id": "2026-H46-geo",
   "hafta": "2026-H46",
   "tur": "geometri",
   "baslik": "İki dik açılı dörtgen",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Geometri",
    "Alan",
    "Eşlik"
   ],
   "zorluk": 2,
   "baslangic": "2026-11-09",
   "cozumTarihi": "2026-11-15",
   "metin": "ABCD bir dışbükey dörtgen olmak üzere s(ABC) = s(ADC) = 90° ve |AB| = |BC| olsun. |AD| = 2 ve |DC| = 8 olduğuna göre ABCD dörtgeninin alanı kaç birimkaredir?",
   "ipuclari": [
    "Dik açılar ve eşit iki kenar var, ama eşit kenarlar bilinen kenarlara bağlı değil. B'den yeni dik çizgiler çizmeyi düşün.",
    "B'den DA doğrusuna ve DC doğrusuna dikler in; ayaklar E ve F olsun. DEBF nasıl bir dörtgendir? ABE ve CBF üçgenlerini karşılaştır.",
    "ABE ≅ CBF olduğunu göster: DEBF bir kare olur ve ABCD'nin alanı bu karenin alanına eşittir (bir üçgen çıkar, eşi eklenir). Karenin kenarını |AD| ve |DC| ile yaz."
   ],
   "cevapMetin": "25",
   "birim": "",
   "sekil": {
    "nesne": [
     {
      "id": "A",
      "tur": "nokta",
      "ad": "A",
      "x": 470,
      "y": 620
     },
     {
      "id": "B",
      "tur": "nokta",
      "ad": "B",
      "x": 650,
      "y": 320
     },
     {
      "id": "C",
      "tur": "nokta",
      "ad": "C",
      "x": 350,
      "y": 140
     },
     {
      "id": "D",
      "tur": "nokta",
      "ad": "D",
      "x": 350,
      "y": 620
     },
     {
      "id": "AB",
      "tur": "parca",
      "p": "A",
      "q": "B"
     },
     {
      "id": "BC",
      "tur": "parca",
      "p": "B",
      "q": "C"
     },
     {
      "id": "DC",
      "tur": "parca",
      "p": "D",
      "q": "C"
     },
     {
      "id": "DA",
      "tur": "parca",
      "p": "D",
      "q": "A"
     },
     {
      "id": "cAB",
      "tur": "centik",
      "a": "A",
      "b": "B",
      "n": 1
     },
     {
      "id": "cBC",
      "tur": "centik",
      "a": "B",
      "b": "C",
      "n": 1
     },
     {
      "id": "aABC",
      "tur": "aci",
      "a": "A",
      "v": "B",
      "c": "C",
      "metin": "90"
     },
     {
      "id": "aADC",
      "tur": "aci",
      "a": "A",
      "v": "D",
      "c": "C",
      "metin": "90"
     },
     {
      "id": "uDA",
      "tur": "uz",
      "a": "D",
      "b": "A",
      "metin": "2"
     },
     {
      "id": "uDC",
      "tur": "uz",
      "a": "D",
      "b": "C",
      "metin": "8"
     }
    ],
    "olcek": 60,
    "uyduruldu": true
   },
   "esin": "TÜBİTAK Ortaokul 1. aşama geometri (alan, ek çizim) tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cozum": "<p><b>1. Neden ek çizim?</b> Eşit kenarlar |AB| = |BC|, bilinen kenarlar |AD| = 2 ve |DC| = 8 ile doğrudan bağlı değil. B'den DA doğrusuna ve DC doğrusuna dikler inelim; ayaklar E ve F olsun. (E, [DA]'nın A tarafındaki uzantısında; F, [DC] üzerinde.)</p>\n<p><b>2. Dikdörtgen.</b> DEBF dörtgeninin D, E, F açıları 90° olduğundan DEBF bir dikdörtgendir; s(EBF) = 90°.</p>\n<p><b>3. Eşlik.</b> s(EBF) = s(ABC) = 90°. İkisinden de s(ABF) çıkarılınca s(EBA) = s(FBC) kalır. ABE ve CBF dik üçgenlerinde hipotenüsler eşit (|AB| = |BC|) ve birer dar açı eşit olduğundan ABE ≅ CBF. Buradan <b>|BE| = |BF|</b> ve <b>|AE| = |CF|</b>.</p>\n<p><b>4. Kare.</b> Komşu iki kenarı eşit olan dikdörtgen karedir: DEBF bir karedir, |DE| = |DF|. |AE| = |CF| = t dersek |DE| = 2 + t ve |DF| = 8 − t; 2 + t = 8 − t, yani t = 3 ve karenin kenarı 5.</p>\n<p><b>5. Alanı taşı.</b> ABCD dörtgeni, DEBF karesinden ABE üçgeni çıkarılıp ona eş CBF üçgeni eklenerek elde edilir. Öyleyse alan(ABCD) = alan(DEBF) = 5<sup>2</sup> = <b>25</b>.</p>\n<p><i>Başka bir yol (Pisagor):</i> [AC] köşegenini çizelim. ADC dik üçgeninde |AC|<sup>2</sup> = 2<sup>2</sup> + 8<sup>2</sup> = 68 ve alan(ADC) = 2 · 8 / 2 = 8. ABC ikizkenar dik üçgeninde |AB|<sup>2</sup> = |AC|<sup>2</sup> / 2 = 34 ve alan(ABC) = 34 / 2 = 17. Toplam 8 + 17 = 25.</p>\n<p><i>Bir adım ileri:</i> Genel olarak |AD| = a ve |DC| = b ise karenin kenarı (a + b)/2 ve alan (a + b)<sup>2</sup>/4 olur. Karenin köşegeni [BD] olduğundan [BD], ADC açısının <b>açıortayıdır</b>. Bu soruda |BD| kaçtır? (Cevap: 5√2.)</p>",
   "cevapAcik": "25",
   "svg": {
    "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"470\" y1=\"620\" x2=\"650\" y2=\"320\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"650\" y1=\"320\" x2=\"350\" y2=\"140\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"620\" x2=\"350\" y2=\"140\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"620\" x2=\"470\" y2=\"620\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"553.311555179442\" y1=\"463.65455234972717\" x2=\"566.688444820558\" y2=\"476.34544765027283\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"493.65455234972717\" y1=\"236.68844482055783\" x2=\"506.34544765027283\" y2=\"223.31155517944217\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M641.7680679131596 333.7198868114007 L628.0481811017588 325.48795472456027 L636.2801131885993 311.7680679131596\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M366 620 L366 604 L350 604\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"410\" y=\"640\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2</text><text x=\"330\" y=\"380\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">8</text><circle cx=\"470\" cy=\"620\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"471.53392997769475\" y=\"639.9410897100316\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"650\" cy=\"320\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"667.6094219984435\" y=\"310.5180035392996\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"350\" cy=\"140\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"343.08589282345287\" y=\"121.2331376636578\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"350\" cy=\"620\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"340.5180035392996\" y=\"637.6094219984435\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text>",
    "kutu": {
     "x": 280,
     "y": 70,
     "w": 440,
     "h": 620
    }
   },
   "adimlar": [
    {
     "baslik": "Ek çizim: B'den dikler",
     "metin": "<p>Eşit kenarlar |AB| = |BC| bilinen kenarlara bağlı değil. B'den DA doğrusuna ve DC doğrusuna dikler inelim; ayaklar <b>E</b> ve <b>F</b> olsun.</p><p>DEBF dörtgeninin D, E ve F açıları 90° olduğundan DEBF bir <b>dikdörtgendir</b>; B açısı da 90°.</p>",
     "ekle": [
      {
       "id": "E",
       "tur": "nokta",
       "ad": "E",
       "uzerinde": "DA",
       "t": 2.5
      },
      {
       "id": "F",
       "tur": "nokta",
       "ad": "F",
       "uzerinde": "DC",
       "t": 0.625
      },
      {
       "id": "AE",
       "tur": "parca",
       "p": "A",
       "q": "E"
      },
      {
       "id": "BE",
       "tur": "parca",
       "p": "B",
       "q": "E"
      },
      {
       "id": "BF",
       "tur": "parca",
       "p": "B",
       "q": "F"
      },
      {
       "id": "n_BED",
       "tur": "aci",
       "a": "B",
       "v": "E",
       "c": "D",
       "metin": "90"
      },
      {
       "id": "n_BFD",
       "tur": "aci",
       "a": "B",
       "v": "F",
       "c": "D",
       "metin": "90"
      }
     ],
     "vurgu": [
      "BE",
      "BF",
      "AE"
     ],
     "gizle": [
      "aABC"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"470\" y1=\"620\" x2=\"650\" y2=\"320\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"650\" y1=\"320\" x2=\"350\" y2=\"140\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"620\" x2=\"350\" y2=\"140\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"620\" x2=\"470\" y2=\"620\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"470\" y1=\"620\" x2=\"650\" y2=\"620\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"650\" y1=\"320\" x2=\"650\" y2=\"620\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"650\" y1=\"320\" x2=\"350\" y2=\"320\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"553.311555179442\" y1=\"463.65455234972717\" x2=\"566.688444820558\" y2=\"476.34544765027283\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"493.65455234972717\" y1=\"236.68844482055783\" x2=\"506.34544765027283\" y2=\"223.31155517944217\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M366 620 L366 604 L350 604\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"410\" y=\"640\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2</text><text x=\"330\" y=\"380\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">8</text><path d=\"M650 604 L634 604 L634 620\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M366 320 L366 336 L350 336\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><circle cx=\"470\" cy=\"620\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"471.53392997769475\" y=\"639.9410897100316\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"650\" cy=\"320\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"667.6094219984435\" y=\"310.5180035392996\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"350\" cy=\"140\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"343.08589282345287\" y=\"121.2331376636578\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"350\" cy=\"620\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"340.5180035392996\" y=\"637.6094219984435\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"650\" cy=\"620\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"664.142135623731\" y=\"634.142135623731\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"350\" cy=\"320\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"335.85786437626905\" y=\"305.85786437626905\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
      "kutu": {
       "x": 280,
       "y": 70,
       "w": 440,
       "h": 620
      }
     }
    },
    {
     "baslik": "Eş üçgenler",
     "metin": "<p>s(EBF) = 90° = s(ABC). İkisinden de s(ABF) çıkarılırsa <b>s(EBA) = s(FBC)</b> kalır.</p><p>ABE ve CBF dik üçgenlerinde hipotenüsler eşit (|AB| = |BC|) ve birer dar açı eşit. Bu yüzden ABE ≅ CBF: <b>|BE| = |BF|</b> ve <b>|AE| = |CF|</b>.</p>",
     "ekle": [
      {
       "id": "y_EBA",
       "tur": "yay",
       "a": "E",
       "v": "B",
       "c": "A",
       "n": 1
      },
      {
       "id": "y_FBC",
       "tur": "yay",
       "a": "F",
       "v": "B",
       "c": "C",
       "n": 1
      },
      {
       "id": "cBE",
       "tur": "centik",
       "a": "B",
       "b": "E",
       "n": 2
      },
      {
       "id": "cBF",
       "tur": "centik",
       "a": "B",
       "b": "F",
       "n": 2
      }
     ],
     "vurgu": [
      "AB",
      "BC"
     ],
     "bolge": [
      [
       "A",
       "B",
       "E"
      ],
      [
       "C",
       "B",
       "F"
      ]
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"470,620 650,320 650,620\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"350,140 650,320 350,320\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"470\" y1=\"620\" x2=\"650\" y2=\"320\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"650\" y1=\"320\" x2=\"350\" y2=\"140\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"620\" x2=\"350\" y2=\"140\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"620\" x2=\"470\" y2=\"620\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"470\" y1=\"620\" x2=\"650\" y2=\"620\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"650\" y1=\"320\" x2=\"650\" y2=\"620\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"650\" y1=\"320\" x2=\"350\" y2=\"320\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"553.311555179442\" y1=\"463.65455234972717\" x2=\"566.688444820558\" y2=\"476.34544765027283\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"493.65455234972717\" y1=\"236.68844482055783\" x2=\"506.34544765027283\" y2=\"223.31155517944217\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"659\" y1=\"469\" x2=\"641\" y2=\"465\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"659\" y1=\"475\" x2=\"641\" y2=\"471\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"501\" y1=\"329\" x2=\"505\" y2=\"311\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"495\" y1=\"329\" x2=\"499\" y2=\"311\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M650 344 A24 24 0 0 1 637.6521018697393 340.57983021710106\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M626 320 A24 24 0 0 1 629.4201697828989 307.65210186973934\" fill=\"none\" stroke=\"#5fd39d\" stroke-width=\"2.4\"/><path d=\"M641.7680679131596 333.7198868114007 L628.0481811017588 325.48795472456027 L636.2801131885993 311.7680679131596\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M366 620 L366 604 L350 604\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"410\" y=\"640\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2</text><text x=\"330\" y=\"380\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">8</text><path d=\"M650 604 L634 604 L634 620\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><path d=\"M366 320 L366 336 L350 336\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><circle cx=\"470\" cy=\"620\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"471.53392997769475\" y=\"639.9410897100316\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"650\" cy=\"320\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"667.6094219984435\" y=\"310.5180035392996\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"350\" cy=\"140\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"343.08589282345287\" y=\"121.2331376636578\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"350\" cy=\"620\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"340.5180035392996\" y=\"637.6094219984435\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"650\" cy=\"620\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"664.142135623731\" y=\"634.142135623731\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"350\" cy=\"320\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"335.85786437626905\" y=\"305.85786437626905\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
      "kutu": {
       "x": 280,
       "y": 70,
       "w": 440,
       "h": 620
      }
     }
    },
    {
     "baslik": "DEBF bir kare",
     "metin": "<p>Dikdörtgenin iki komşu kenarı eşit (|BE| = |BF|), yani <b>DEBF bir karedir</b>: |DE| = |DF|.</p><p>|AE| = |CF| = t diyelim. |DE| = 2 + t ve |DF| = 8 − t. Buradan 2 + t = 8 − t, <b>t = 3</b> ve karenin kenarı <b>5</b>.</p>",
     "ekle": [
      {
       "id": "uAE",
       "tur": "uz",
       "a": "A",
       "b": "E",
       "metin": "3"
      },
      {
       "id": "uCF",
       "tur": "uz",
       "a": "C",
       "b": "F",
       "metin": "3"
      }
     ],
     "vurgu": [
      "AE",
      "DA",
      "BE",
      "BF"
     ],
     "bolge": [
      [
       "D",
       "E",
       "B"
      ],
      [
       "D",
       "B",
       "F"
      ]
     ],
     "gizle": [
      "y_EBA",
      "y_FBC"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"350,620 650,620 650,320\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"350,620 650,320 350,320\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"470\" y1=\"620\" x2=\"650\" y2=\"320\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"650\" y1=\"320\" x2=\"350\" y2=\"140\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"620\" x2=\"350\" y2=\"140\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"620\" x2=\"470\" y2=\"620\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"470\" y1=\"620\" x2=\"650\" y2=\"620\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"650\" y1=\"320\" x2=\"650\" y2=\"620\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"650\" y1=\"320\" x2=\"350\" y2=\"320\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"553.311555179442\" y1=\"463.65455234972717\" x2=\"566.688444820558\" y2=\"476.34544765027283\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"493.65455234972717\" y1=\"236.68844482055783\" x2=\"506.34544765027283\" y2=\"223.31155517944217\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"659\" y1=\"469\" x2=\"641\" y2=\"465\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"659\" y1=\"475\" x2=\"641\" y2=\"471\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"501\" y1=\"329\" x2=\"505\" y2=\"311\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"495\" y1=\"329\" x2=\"499\" y2=\"311\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M641.7680679131596 333.7198868114007 L628.0481811017588 325.48795472456027 L636.2801131885993 311.7680679131596\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M366 620 L366 604 L350 604\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"410\" y=\"640\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2</text><text x=\"330\" y=\"380\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">8</text><path d=\"M650 604 L634 604 L634 620\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><path d=\"M366 320 L366 336 L350 336\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"560\" y=\"640\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><text x=\"330\" y=\"230\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><circle cx=\"470\" cy=\"620\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"471.53392997769475\" y=\"639.9410897100316\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"650\" cy=\"320\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"667.6094219984435\" y=\"310.5180035392996\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"350\" cy=\"140\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"343.08589282345287\" y=\"121.2331376636578\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"350\" cy=\"620\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"340.5180035392996\" y=\"637.6094219984435\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"650\" cy=\"620\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"664.142135623731\" y=\"634.142135623731\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"350\" cy=\"320\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"335.85786437626905\" y=\"305.85786437626905\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
      "kutu": {
       "x": 280,
       "y": 70,
       "w": 440,
       "h": 620
      }
     }
    },
    {
     "baslik": "Alanı taşı",
     "metin": "<p>ABCD dörtgeni kareden ABE üçgeni çıkarılıp ona eş olan CBF üçgeni eklenerek elde edilir. Bu yüzden alan(ABCD) = alan(DEBF) = 5<sup>2</sup> = <b>25</b>.</p>",
     "ekle": [],
     "vurgu": [
      "AB",
      "BC"
     ],
     "bolge": [
      [
       "A",
       "B",
       "E"
      ],
      [
       "C",
       "B",
       "F"
      ]
     ],
     "gizle": [
      "y_EBA",
      "y_FBC",
      "n_BED",
      "n_BFD"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"470,620 650,320 650,620\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"350,140 650,320 350,320\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"470\" y1=\"620\" x2=\"650\" y2=\"320\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"650\" y1=\"320\" x2=\"350\" y2=\"140\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"620\" x2=\"350\" y2=\"140\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"620\" x2=\"470\" y2=\"620\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"470\" y1=\"620\" x2=\"650\" y2=\"620\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"650\" y1=\"320\" x2=\"650\" y2=\"620\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"650\" y1=\"320\" x2=\"350\" y2=\"320\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"553.311555179442\" y1=\"463.65455234972717\" x2=\"566.688444820558\" y2=\"476.34544765027283\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"493.65455234972717\" y1=\"236.68844482055783\" x2=\"506.34544765027283\" y2=\"223.31155517944217\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"659\" y1=\"469\" x2=\"641\" y2=\"465\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"659\" y1=\"475\" x2=\"641\" y2=\"471\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"501\" y1=\"329\" x2=\"505\" y2=\"311\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"495\" y1=\"329\" x2=\"499\" y2=\"311\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M641.7680679131596 333.7198868114007 L628.0481811017588 325.48795472456027 L636.2801131885993 311.7680679131596\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M366 620 L366 604 L350 604\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"410\" y=\"640\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">2</text><text x=\"330\" y=\"380\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">8</text><text x=\"560\" y=\"640\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><text x=\"330\" y=\"230\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><circle cx=\"470\" cy=\"620\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"471.53392997769475\" y=\"639.9410897100316\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"650\" cy=\"320\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"667.6094219984435\" y=\"310.5180035392996\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"350\" cy=\"140\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"343.08589282345287\" y=\"121.2331376636578\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"350\" cy=\"620\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"340.5180035392996\" y=\"637.6094219984435\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"650\" cy=\"620\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"664.142135623731\" y=\"634.142135623731\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"350\" cy=\"320\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"335.85786437626905\" y=\"305.85786437626905\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
      "kutu": {
       "x": 280,
       "y": 70,
       "w": 440,
       "h": 620
      }
     }
    }
   ]
  },
  {
   "id": "2026-H45-mat",
   "hafta": "2026-H45",
   "tur": "matematik",
   "baslik": "2ⁿ + n² ve 5",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Sayılar",
    "Modüler aritmetik"
   ],
   "zorluk": 2,
   "baslangic": "2026-11-02",
   "cozumTarihi": "2026-11-08",
   "metin": "1 ≤ n ≤ 2026 olmak üzere, 2<sup>n</sup> + n<sup>2</sup> sayısı 5 ile tam bölünecek biçimde kaç tane n tam sayısı vardır? (Örneğin n = 6 için 2<sup>6</sup> + 6<sup>2</sup> = 64 + 36 = 100, 5 ile bölünür.)",
   "ipuclari": [
    "2<sup>n</sup> ve n<sup>2</sup> sayılarının 5'e bölümünden kalanlarına bak. Her ikisi de belirli aralıklarla tekrar eder.",
    "2<sup>n</sup>'nin kalanları 4 adımda bir, n<sup>2</sup>'nin kalanları 5 adımda bir tekrar eder. İkisi birlikte kaç adımda bir tekrar eder?",
    "n = 1, 2, …, 20 için tablo yap, uygun n'leri işaretle; sonra 2026'yı 20'ye böl ve artan kısmı ayrıca say."
   ],
   "birim": "",
   "esin": "TÜBİTAK Ortaokul 1. aşama tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cevapOzet": "7976ce62fe80a9a743a1cfc4346bb7a90c37cd9736e968e11b10289696db5463",
   "cozum": "<p><b>1. Kalanlar tekrar eder.</b> 2<sup>n</sup>'nin 5'e bölümünden kalanlar n = 1, 2, 3, 4, … için 2, 4, 3, 1, 2, 4, 3, 1, … biçiminde <b>4 adımda bir</b> tekrar eder (2<sup>4</sup> = 16 ≡ 1). n<sup>2</sup>'nin kalanı ise yalnızca n'nin 5'e bölümünden kalana bağlıdır: n ≡ 0 → 0, n ≡ ±1 → 1, n ≡ ±2 → 4. Yani <b>5 adımda bir</b> tekrar eder.</p>\n<p><b>2. Hangi durumlar uyar?</b> 2<sup>n</sup> + n<sup>2</sup> ≡ 0 (mod 5) olmalı. 2<sup>n</sup> hiçbir zaman 5'e bölünmediğinden n 5'in katı olamaz.</p>\n<p>• n ≡ 1 ya da 4 (mod 5) ise n<sup>2</sup> ≡ 1, o hâlde 2<sup>n</sup> ≡ 4 gerekir; bu da n ≡ 2 (mod 4) demektir. İki koşulu birlikte sağlayanlar: n ≡ 6 ya da 14 (mod 20).</p>\n<p>• n ≡ 2 ya da 3 (mod 5) ise n<sup>2</sup> ≡ 4, o hâlde 2<sup>n</sup> ≡ 1 gerekir; bu da n ≡ 0 (mod 4) demektir. Birlikte: n ≡ 12 ya da 8 (mod 20).</p>\n<p>Sonuç: 2<sup>n</sup> + n<sup>2</sup> sayısı 5'e bölünür ⇔ n'nin 20'ye bölümünden kalan <b>6, 8, 12 ya da 14</b>. (Kontrol: n = 8 için 256 + 64 = 320.)</p>\n<p><b>3. Sayma.</b> 2026 = 20 · 101 + 6. İlk 2020 sayıda her 20'lik blokta 4 uygun n vardır: 101 · 4 = 404. Kalan 2021, …, 2026 sayılarının 20'ye bölümünden kalanları 1, …, 6'dır; yalnızca 2026 (kalan 6) uyar.</p>\n<p>Cevap: 404 + 1 = <b>405</b>.</p>\n<p><i>Bir adım ileri:</i> Aynı soruyu 5 yerine 7 ile sor: 2<sup>n</sup> + n<sup>2</sup> sayısı 7 ile bölünebilir mi? 2<sup>n</sup>'nin 7'ye bölümünden kalanlar yalnızca 1, 2, 4; −n<sup>2</sup>'nin kalanları ise 0, 6, 3, 5. Bu iki küme hiç kesişmediği için <b>hiçbir n için</b> 7 ile bölünmez. Bunu kendin gösterebilir misin?</p>",
   "cevapAcik": "405"
  },
  {
   "id": "2026-H45-geo",
   "hafta": "2026-H45",
   "tur": "geometri",
   "baslik": "Eşkenar üçgende 30° açı",
   "seviye": "Ortaokul 7–8 · Lise 9",
   "konu": [
    "Geometri",
    "Uzunluk",
    "Döndürme"
   ],
   "zorluk": 2,
   "baslangic": "2026-11-02",
   "cozumTarihi": "2026-11-08",
   "metin": "ABC bir eşkenar üçgen olmak üzere D ve E noktaları [BC] kenarı üzerinde, B, D, E, C sırasıyla yer alıyor. s(DAE) = 30°, |BD| = 3 ve |EC| = 5 olduğuna göre |DE| = x kaç birimdir?",
   "ipuclari": [
    "|BD| ve |EC| parçaları şeklin iki ucunda duruyor. Onları tek bir üçgende buluşturmanın yolunu ara.",
    "s(BAD) + s(EAC) = 60° − 30° = 30°, yani s(DAE)'ye eşit. Bu eşitlik bir eşlik kurmaya yarar.",
    "ABD üçgenini A etrafında 60° döndürüp [AC] kenarının üzerine taşı. D'nin yeni yeri ile E ve C bir üçgen oluşturur; bu üçgenin C açısına bak."
   ],
   "cevapMetin": "7",
   "birim": "",
   "sekil": {
    "nesne": [
     {
      "id": "A",
      "tur": "nokta",
      "ad": "A",
      "x": 500,
      "y": 102.346
     },
     {
      "id": "B",
      "tur": "nokta",
      "ad": "B",
      "x": 230,
      "y": 570
     },
     {
      "id": "C",
      "tur": "nokta",
      "ad": "C",
      "x": 770,
      "y": 570
     },
     {
      "id": "D",
      "tur": "nokta",
      "ad": "D",
      "x": 338,
      "y": 570
     },
     {
      "id": "E",
      "tur": "nokta",
      "ad": "E",
      "x": 590,
      "y": 570
     },
     {
      "id": "AB",
      "tur": "parca",
      "p": "A",
      "q": "B"
     },
     {
      "id": "BC",
      "tur": "parca",
      "p": "B",
      "q": "C"
     },
     {
      "id": "AC",
      "tur": "parca",
      "p": "A",
      "q": "C"
     },
     {
      "id": "AD",
      "tur": "parca",
      "p": "A",
      "q": "D"
     },
     {
      "id": "AE",
      "tur": "parca",
      "p": "A",
      "q": "E"
     },
     {
      "id": "cAB",
      "tur": "centik",
      "a": "A",
      "b": "B",
      "n": 1
     },
     {
      "id": "cAC",
      "tur": "centik",
      "a": "A",
      "b": "C",
      "n": 1
     },
     {
      "id": "aDAE",
      "tur": "aci",
      "a": "D",
      "v": "A",
      "c": "E",
      "metin": "30"
     },
     {
      "id": "uBD",
      "tur": "uz",
      "a": "B",
      "b": "D",
      "metin": "3"
     },
     {
      "id": "uEC",
      "tur": "uz",
      "a": "E",
      "b": "C",
      "metin": "5"
     },
     {
      "id": "uDE",
      "tur": "uz",
      "a": "D",
      "b": "E",
      "metin": "x"
     }
    ],
    "olcek": 36,
    "uyduruldu": true
   },
   "esin": "TÜBİTAK Ortaokul 1. aşama tarzında özgün soru",
   "hazirlayan": "Master Class",
   "cozum": "<p><b>1. Neden ek çizim?</b> Bilinen uzunluklar |BD| = 3 ve |EC| = 5 şeklin iki ucunda duruyor. 30° açı ise eşkenar üçgenin 60°'lik A açısının tam yarısı: s(BAD) + s(EAC) = 60° − 30° = 30° = s(DAE). Bu iki bilgiyi buluşturmak için bir üçgeni taşıyacağız.</p>\n<p><b>2. Döndürme.</b> ABD üçgenini A etrafında 60° döndürelim. |AB| = |AC| ve s(BAC) = 60° olduğundan B noktası C'ye gider. D'nin gittiği nokta K olsun. Döndürme uzunluk ve açıları korur: |CK| = |BD| = 3, |AK| = |AD|, s(CAK) = s(BAD) ve s(ACK) = s(ABD) = 60°.</p>\n<p><b>3. Eşlik.</b> s(KAE) = s(KAC) + s(CAE) = s(BAD) + s(CAE) = 30° = s(DAE). ADE ve AKE üçgenlerinde |AD| = |AK|, [AE] ortak kenar ve aradaki açılar eşit. Kenar-açı-kenar eşliğinden ADE ≅ AKE, dolayısıyla <b>|DE| = |KE| = x</b>.</p>\n<p><b>4. 120°'lik açı.</b> C köşesinde s(ECK) = s(ACB) + s(ACK) = 60° + 60° = 120°. Şimdi x, kenarları |EC| = 5 ve |CK| = 3 olan, aradaki açısı 120° olan ECK üçgeninin üçüncü kenarıdır.</p>\n<p><b>5. Dik indir, Pisagor uygula.</b> K'den BC doğrusuna dik inelim; ayak H, [EC]'nin C tarafındaki uzantısında olur. s(KCH) = 180° − 120° = 60° olduğundan CHK bir 30°-60°-90° üçgenidir: |CH| = 3/2 ve |KH| = 3√3/2. EHK dik üçgeninde |EH| = 5 + 3/2 = 13/2 ve</p>\n<p>x² = (13/2)² + (3√3/2)² = 169/4 + 27/4 = 196/4 = 49, yani <b>x = 7</b>.</p>\n<p><i>Sağlama:</i> |BC| = 3 + 7 + 5 = 15. Şekil kenarı 15 olan eşkenar üçgenle tutarlıdır.</p>\n<p><i>Başka bir yol (kosinüs teoremi):</i> ECK üçgeninde x² = 5² + 3² − 2·5·3·cos120° = 25 + 9 + 15 = 49.</p>\n<p><i>Bir adım ileri:</i> Aynı kurguda |BD| = a ve |EC| = b ise |DE|² = a² + ab + b² olur. Kenarları tam sayı olan örnekler (a, b, |DE|) = (3, 5, 7), (5, 3, 7), (7, 8, 13) … Böyle bir eşkenar üçgenin kenarı a + b + |DE| olur; (7, 8, 13) için kenar kaçtır ve s(DAE) yine 30° müdür? (Cevap: 28; evet.)</p>",
   "cevapAcik": "7",
   "svg": {
    "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"500\" y1=\"102.346\" x2=\"230\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"570\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"338\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"590\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"371.79423026106514\" y1=\"342.4050490337952\" x2=\"358.20576973893486\" y2=\"329.9409509662048\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"643.7942293566899\" y1=\"333.40505310348374\" x2=\"626.2057706433101\" y2=\"338.94094689651627\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M483.3063308707732 150.53650088246556 A51.000029061746744 51.000029061746744 0 0 0 509.63809395045257 152.4270354256106\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"494.77229295690626\" y=\"175.15860414301537\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">30°</text><text x=\"284\" y=\"590\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><text x=\"680\" y=\"590\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">5</text><text x=\"464\" y=\"590\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><circle cx=\"500\" cy=\"102.346\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.7692303061348\" y=\"82.3607983563807\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"230\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"211.21798412000442\" y=\"576.8728363492515\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"770\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"788.9989486566482\" y=\"576.248195734934\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"338\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"321.1062472278596\" y=\"580.7051911367242\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"590\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"604.8962954122884\" y=\"583.3454255454757\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text>",
    "kutu": {
     "x": 160,
     "y": 32.346000000000004,
     "w": 680,
     "h": 607.654
    }
   },
   "adimlar": [
    {
     "baslik": "Ek çizim: döndürme",
     "metin": "<p>|BD| ve |EC| birbirinden uzak. ABD üçgenini A etrafında 60° döndürelim: |AB| = |AC| ve s(BAC) = 60° olduğundan <b>B, C'ye gider</b>. D'nin gittiği nokta K olsun.</p><p>Döndürme uzunluk ve açıları korur: |CK| = |BD| = <b>3</b>, |AK| = |AD|, s(ACK) = s(ABD) = 60° ve s(CAK) = s(BAD).</p>",
     "ekle": [
      {
       "id": "K",
       "tur": "nokta",
       "ad": "K",
       "turet": "dondur",
       "m": "A",
       "a": "D",
       "derece": 60
      },
      {
       "id": "AK",
       "tur": "parca",
       "p": "A",
       "q": "K"
      },
      {
       "id": "CK",
       "tur": "parca",
       "p": "C",
       "q": "K"
      },
      {
       "id": "uCK",
       "tur": "uz",
       "a": "C",
       "b": "K",
       "metin": "3"
      }
     ],
     "vurgu": [
      "AK",
      "CK"
     ],
     "bolge": [
      [
       "A",
       "B",
       "D"
      ],
      [
       "A",
       "C",
       "K"
      ]
     ],
     "gizle": [
      "uDE"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"500,102.346 230,570 338,570\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"500,102.346 770,570 824.0002441814079,476.4691154130791\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"230\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"570\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"338\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"590\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"824.0002441814079\" y2=\"476.4691154130791\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"770\" y1=\"570\" x2=\"824.0002441814079\" y2=\"476.4691154130791\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"371.79423026106514\" y1=\"342.4050490337952\" x2=\"358.20576973893486\" y2=\"329.9409509662048\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"643.7942293566899\" y1=\"333.40505310348374\" x2=\"626.2057706433101\" y2=\"338.94094689651627\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M483.3063308707732 150.53650088246556 A51.000029061746744 51.000029061746744 0 0 0 509.63809395045257 152.4270354256106\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"494.77229295690626\" y=\"175.15860414301537\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">30°</text><text x=\"284\" y=\"590\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><text x=\"680\" y=\"590\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">5</text><text x=\"814.3206171128703\" y=\"533.2345803158696\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><circle cx=\"500\" cy=\"102.346\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.7692303061348\" y=\"82.3607983563807\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"230\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"211.21798412000442\" y=\"576.8728363492515\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"770\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"788.9989486566482\" y=\"576.248195734934\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"338\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"321.1062472278596\" y=\"580.7051911367242\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"590\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"604.8962954122884\" y=\"583.3454255454757\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"824.0002441814079\" cy=\"476.4691154130791\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"844.0002441814073\" y=\"476.46911041385573\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">K</text>",
      "kutu": {
       "x": 160,
       "y": 32.346000000000004,
       "w": 734.0002441814079,
       "h": 607.654
      }
     }
    },
    {
     "baslik": "Eş üçgenler",
     "metin": "<p>s(KAE) = s(KAC) + s(CAE) = s(BAD) + s(CAE) = 60° − 30° = <b>30°</b> = s(DAE).</p><p>ADE ve AKE üçgenlerinde |AD| = |AK|, [AE] ortak ve aradaki açılar 30°. Kenar-açı-kenar eşliğinden ADE ≅ AKE, yani <b>|DE| = |KE| = x</b>.</p>",
     "ekle": [
      {
       "id": "KE",
       "tur": "parca",
       "p": "K",
       "q": "E"
      },
      {
       "id": "n_KAE",
       "tur": "aci",
       "a": "E",
       "v": "A",
       "c": "K",
       "metin": "30"
      }
     ],
     "vurgu": [
      "KE",
      "AD",
      "AK"
     ],
     "bolge": [
      [
       "A",
       "D",
       "E"
      ],
      [
       "A",
       "K",
       "E"
      ]
     ],
     "gizle": [
      "uDE",
      "uBD"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"500,102.346 338,570 590,570\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"500,102.346 824.0002441814079,476.4691154130791 590,570\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"230\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"570\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"338\" y2=\"570\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"590\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"824.0002441814079\" y2=\"476.4691154130791\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"770\" y1=\"570\" x2=\"824.0002441814079\" y2=\"476.4691154130791\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"824.0002441814079\" y1=\"476.4691154130791\" x2=\"590\" y2=\"570\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"371.79423026106514\" y1=\"342.4050490337952\" x2=\"358.20576973893486\" y2=\"329.9409509662048\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"643.7942293566899\" y1=\"333.40505310348374\" x2=\"626.2057706433101\" y2=\"338.94094689651627\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M483.3063308707732 150.53650088246556 A51.000029061746744 51.000029061746744 0 0 0 509.63809395045257 152.4270354256106\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"494.77229295690626\" y=\"175.15860414301537\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">30°</text><text x=\"680\" y=\"590\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">5</text><text x=\"814.3206171128703\" y=\"533.2345803158696\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><path d=\"M511.3389211366558 161.2647980582404 A59.99996580974869 59.99996580974869 0 0 0 539.2792063175922 147.70170359096022\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"535.8092303671233\" y=\"176.11383454402232\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">30°</text><circle cx=\"500\" cy=\"102.346\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.7692303061348\" y=\"82.3607983563807\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"230\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"211.21798412000442\" y=\"576.8728363492515\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"770\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"788.9989486566482\" y=\"576.248195734934\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"338\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"321.1062472278596\" y=\"580.7051911367242\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"590\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"604.8962954122884\" y=\"583.3454255454757\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"824.0002441814079\" cy=\"476.4691154130791\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"844.0002441814073\" y=\"476.46911041385573\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">K</text>",
      "kutu": {
       "x": 160,
       "y": 32.346000000000004,
       "w": 734.0002441814079,
       "h": 607.654
      }
     }
    },
    {
     "baslik": "120° açı",
     "metin": "<p>C köşesinde s(ECK) = s(ACB) + s(ACK) = 60° + 60° = <b>120°</b>. Artık x, kenarları 5 ve 3, aradaki açısı 120° olan ECK üçgeninin üçüncü kenarı.</p>",
     "ekle": [
      {
       "id": "n_ECK",
       "tur": "aci",
       "a": "E",
       "v": "C",
       "c": "K",
       "metin": "120"
      }
     ],
     "vurgu": [
      "CK",
      "KE"
     ],
     "bolge": [
      [
       "E",
       "C",
       "K"
      ]
     ],
     "gizle": [
      "uDE",
      "uBD",
      "aDAE",
      "n_KAE"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"590,570 770,570 824.0002441814079,476.4691154130791\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"230\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"570\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"338\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"590\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"824.0002441814079\" y2=\"476.4691154130791\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"770\" y1=\"570\" x2=\"824.0002441814079\" y2=\"476.4691154130791\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"824.0002441814079\" y1=\"476.4691154130791\" x2=\"590\" y2=\"570\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"371.79423026106514\" y1=\"342.4050490337952\" x2=\"358.20576973893486\" y2=\"329.9409509662048\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"643.7942293566899\" y1=\"333.40505310348374\" x2=\"626.2057706433101\" y2=\"338.94094689651627\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"680\" y=\"590\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">5</text><text x=\"814.3206171128703\" y=\"533.2345803158696\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">3</text><path d=\"M740 570 A30 30 0 0 1 785.000033913995 544.0192574667504\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"747.5000254355106\" y=\"531.0288421445124\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">120°</text><circle cx=\"500\" cy=\"102.346\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.7692303061348\" y=\"82.3607983563807\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"230\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"211.21798412000442\" y=\"576.8728363492515\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"770\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"788.9989486566482\" y=\"576.248195734934\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"338\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"321.1062472278596\" y=\"580.7051911367242\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"590\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"604.8962954122884\" y=\"583.3454255454757\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"824.0002441814079\" cy=\"476.4691154130791\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"844.0002441814073\" y=\"476.46911041385573\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">K</text>",
      "kutu": {
       "x": 160,
       "y": 32.346000000000004,
       "w": 734.0002441814079,
       "h": 607.654
      }
     }
    },
    {
     "baslik": "Dik indir",
     "metin": "<p>K'den BC doğrusuna dik inelim, ayak H olsun. s(KCH) = 180° − 120° = 60°, yani CHK bir 30°-60°-90° üçgeni: |CH| = 3/2 ve |KH| = 3√3/2.</p>",
     "ekle": [
      {
       "id": "H",
       "tur": "nokta",
       "ad": "H",
       "uzerinde": "BC",
       "t": 1.1
      },
      {
       "id": "CH",
       "tur": "parca",
       "p": "C",
       "q": "H"
      },
      {
       "id": "KH",
       "tur": "parca",
       "p": "K",
       "q": "H"
      },
      {
       "id": "n_KHC",
       "tur": "aci",
       "a": "K",
       "v": "H",
       "c": "C",
       "metin": "90"
      },
      {
       "id": "n_KCH",
       "tur": "aci",
       "a": "K",
       "v": "C",
       "c": "H",
       "metin": "60"
      }
     ],
     "vurgu": [
      "KH",
      "CH"
     ],
     "bolge": [
      [
       "C",
       "H",
       "K"
      ]
     ],
     "gizle": [
      "uDE",
      "uBD",
      "aDAE",
      "n_KAE",
      "n_ECK",
      "uCK"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"770,570 824,570 824.0002441814079,476.4691154130791\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"230\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"570\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"338\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"590\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"824.0002441814079\" y2=\"476.4691154130791\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"770\" y1=\"570\" x2=\"824.0002441814079\" y2=\"476.4691154130791\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"824.0002441814079\" y1=\"476.4691154130791\" x2=\"590\" y2=\"570\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"770\" y1=\"570\" x2=\"824\" y2=\"570\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"824.0002441814079\" y1=\"476.4691154130791\" x2=\"824\" y2=\"570\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"371.79423026106514\" y1=\"342.4050490337952\" x2=\"358.20576973893486\" y2=\"329.9409509662048\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"643.7942293566899\" y1=\"333.40505310348374\" x2=\"626.2057706433101\" y2=\"338.94094689651627\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"680\" y=\"590\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">5</text><path d=\"M824.0000417712561 554.0000000000546 L808.0000417712561 554.0000000000546 L808 570\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M790.0000452186599 535.3590099556673 A40 40 0 0 1 810 570\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"823.6935952675607\" y=\"539.0000350444813\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><circle cx=\"500\" cy=\"102.346\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.7692303061348\" y=\"82.3607983563807\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"230\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"211.21798412000442\" y=\"576.8728363492515\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"770\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"788.9989486566482\" y=\"576.248195734934\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"338\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"321.1062472278596\" y=\"580.7051911367242\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"590\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"604.8962954122884\" y=\"583.3454255454757\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"824.0002441814079\" cy=\"476.4691154130791\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"844.0002441814073\" y=\"476.46911041385573\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">K</text><circle cx=\"824\" cy=\"570\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"843.2772349182409\" y=\"575.3280591125621\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">H</text>",
      "kutu": {
       "x": 160,
       "y": 32.346000000000004,
       "w": 734.0002441814079,
       "h": 607.654
      }
     }
    },
    {
     "baslik": "Pisagor",
     "metin": "<p>EHK dik üçgeninde |EH| = 5 + 3/2 = 13/2 ve |KH| = 3√3/2:</p><p>x² = (13/2)² + (3√3/2)² = 169/4 + 27/4 = 49, yani <b>x = 7</b>.</p>",
     "ekle": [
      {
       "id": "n_x",
       "tur": "uz",
       "a": "K",
       "b": "E",
       "metin": "7"
      }
     ],
     "vurgu": [
      "KE",
      "KH"
     ],
     "bolge": [
      [
       "E",
       "H",
       "K"
      ]
     ],
     "gizle": [
      "uDE",
      "uBD",
      "aDAE",
      "n_KAE",
      "n_ECK",
      "n_KCH",
      "uCK"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"590,570 824,570 824.0002441814079,476.4691154130791\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"230\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"570\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"770\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"338\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"590\" y2=\"570\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"500\" y1=\"102.346\" x2=\"824.0002441814079\" y2=\"476.4691154130791\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"770\" y1=\"570\" x2=\"824.0002441814079\" y2=\"476.4691154130791\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"824.0002441814079\" y1=\"476.4691154130791\" x2=\"590\" y2=\"570\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"770\" y1=\"570\" x2=\"824\" y2=\"570\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"824.0002441814079\" y1=\"476.4691154130791\" x2=\"824\" y2=\"570\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"371.79423026106514\" y1=\"342.4050490337952\" x2=\"358.20576973893486\" y2=\"329.9409509662048\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"643.7942293566899\" y1=\"333.40505310348374\" x2=\"626.2057706433101\" y2=\"338.94094689651627\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"680\" y=\"590\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">5</text><path d=\"M824.0000417712561 554.0000000000546 L808.0000417712561 554.0000000000546 L808 570\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"714.4231999487243\" y=\"541.8059850914707\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">7</text><circle cx=\"500\" cy=\"102.346\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"500.7692303061348\" y=\"82.3607983563807\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"230\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"211.21798412000442\" y=\"576.8728363492515\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"770\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"788.9989486566482\" y=\"576.248195734934\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"338\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"321.1062472278596\" y=\"580.7051911367242\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"590\" cy=\"570\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"604.8962954122884\" y=\"583.3454255454757\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"824.0002441814079\" cy=\"476.4691154130791\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"844.0002441814073\" y=\"476.46911041385573\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">K</text><circle cx=\"824\" cy=\"570\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"843.2772349182409\" y=\"575.3280591125621\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">H</text>",
      "kutu": {
       "x": 160,
       "y": 32.346000000000004,
       "w": 734.0002441814079,
       "h": 607.654
      }
     }
    }
   ]
  },
  {
   "id": "2026-H44-mat",
   "hafta": "2026-H44",
   "tur": "matematik",
   "baslik": "Artan rakamlar ve 9",
   "seviye": "Ortaokul 6–8 · Lise 9",
   "konu": [
    "Sayılar",
    "Kombinatorik"
   ],
   "zorluk": 2,
   "baslangic": "2026-10-26",
   "cozumTarihi": "2026-11-01",
   "metin": "Rakamları soldan sağa doğru kesin olarak artan dört basamaklı sayılara <b>artan sayı</b> diyelim (örneğin 1358 bir artan sayıdır, 1338 ve 1385 değildir). Kaç tane artan sayı 9 ile tam bölünür?",
   "ipuclari": [
    "Bir artan sayı, hangi rakamları kullandığını bildiğinde tek türlü yazılır. 0 rakamı neden hiç kullanılamaz?",
    "9 ile bölünebilme kuralını hatırla. Dört farklı rakamın toplamı en az ve en çok kaç olabilir?",
    "Toplamı 18 olan dörtlüleri en küçük rakama göre sistemli listele."
   ],
   "cevapOzet": "72233becc7b7d1ade9d4ff5c1929896305652161194189fe57813c68600dd397",
   "birim": "",
   "cozum": "<p>Rakamları kesin artan bir sayıda hiçbir rakam tekrar etmez ve 0 kullanılamaz: 0 ilk basamağa yazılamaz, sonraki bir basamakta da kendinden önceki rakamdan büyük olamaz. Bu yüzden her artan sayı, {1, 2, …, 9} kümesinden seçilen 4 rakama karşılık gelir; rakamları seçip küçükten büyüğe dizmek sayıyı tek türlü verir.</p>\n<p>Bir sayı 9 ile bölünür ⇔ rakamları toplamı 9 ile bölünür. Dört farklı rakamın toplamı en az 1+2+3+4 = 10, en çok 6+7+8+9 = 30'dur. Bu aralıktaki 9'un katları yalnızca <b>18</b> ve <b>27</b>.</p>\n<p><b>Toplam 27:</b> 9 rakamı kullanılmazsa en büyük toplam 5+6+7+8 = 26'dır, yetmez. Demek ki 9 var ve kalan üç rakamın toplamı 18: {3, 7, 8}, {4, 6, 8}, {5, 6, 7}. Üç sayı: 3789, 4689, 5679.</p>\n<p><b>Toplam 18:</b> En küçük rakama göre sayalım. En küçük rakam 1 ise kalan üçün toplamı 17: {2,6,9}, {2,7,8}, {3,5,9}, {3,6,8}, {4,5,8}, {4,6,7} → 6 tane. En küçük 2 ise kalan toplam 16 ve rakamlar en az 3: {3,4,9}, {3,5,8}, {3,6,7}, {4,5,7} → 4 tane. En küçük 3 ise kalan 15 ve rakamlar en az 4: {4,5,6} → 1 tane. En küçük rakam 4 olursa toplam en az 4+5+6+7 = 22 olur. Toplam 6 + 4 + 1 = 11.</p>\n<p>Cevap: 11 + 3 = <b>14</b>.</p>\n<p><i>Bir adım ileri:</i> Bütün artan sayılar C(9, 4) = 126 tanedir ve bunların tam üçte biri, 42 tanesi, 3 ile bölünür. Neden tam üçte bir? Rakamları 3'e bölümünden kalana göre {1, 4, 7}, {2, 5, 8}, {3, 6, 9} gruplarına ayırıp düşün.</p>",
   "cevapAcik": "14",
   "esin": "TÜBİTAK Ortaokul 1. aşama tarzında özgün soru",
   "hazirlayan": "Master Class"
  },
  {
   "id": "2026-H44-geo",
   "hafta": "2026-H44",
   "tur": "geometri",
   "baslik": "Karenin yanındaki eşkenar üçgen",
   "seviye": "Ortaokul 6–8",
   "konu": [
    "Geometri",
    "Açı"
   ],
   "zorluk": 2,
   "baslangic": "2026-10-26",
   "cozumTarihi": "2026-11-01",
   "metin": "ABCD bir kare ve BCE, karenin dışında kalan bir eşkenar üçgendir. [AE] doğru parçası [BD] köşegenini F noktasında kesiyor. s(AFB) = x kaç derecedir?",
   "ipuclari": [
    "|AB| ile |BE| arasında nasıl bir ilişki var?",
    "s(ABE) kaç derecedir? Buna göre ABE üçgeni nasıl bir üçgen?",
    "ABF üçgeninde iki açıyı bulduysan üçüncüsü hazır."
   ],
   "cevapMetin": "120",
   "birim": "°",
   "sekil": {
    "nesne": [
     {
      "id": "A",
      "tur": "nokta",
      "ad": "A",
      "x": 250,
      "y": 550
     },
     {
      "id": "B",
      "tur": "nokta",
      "ad": "B",
      "x": 550,
      "y": 550
     },
     {
      "id": "C",
      "tur": "nokta",
      "ad": "C",
      "x": 550,
      "y": 250
     },
     {
      "id": "D",
      "tur": "nokta",
      "ad": "D",
      "x": 250,
      "y": 250
     },
     {
      "id": "E",
      "tur": "nokta",
      "ad": "E",
      "x": 809.808,
      "y": 400
     },
     {
      "id": "AB",
      "tur": "parca",
      "p": "A",
      "q": "B"
     },
     {
      "id": "BC",
      "tur": "parca",
      "p": "B",
      "q": "C"
     },
     {
      "id": "CD",
      "tur": "parca",
      "p": "C",
      "q": "D"
     },
     {
      "id": "DA",
      "tur": "parca",
      "p": "D",
      "q": "A"
     },
     {
      "id": "CE",
      "tur": "parca",
      "p": "C",
      "q": "E"
     },
     {
      "id": "BE",
      "tur": "parca",
      "p": "B",
      "q": "E"
     },
     {
      "id": "BD",
      "tur": "parca",
      "p": "B",
      "q": "D"
     },
     {
      "id": "AE",
      "tur": "parca",
      "p": "A",
      "q": "E"
     },
     {
      "id": "F",
      "tur": "nokta",
      "ad": "F",
      "turet": "kesisim",
      "a": "AE",
      "b": "BD",
      "i": 0
     },
     {
      "id": "cAB",
      "tur": "centik",
      "a": "A",
      "b": "B",
      "n": 1
     },
     {
      "id": "cBC",
      "tur": "centik",
      "a": "B",
      "b": "C",
      "n": 1
     },
     {
      "id": "cCD",
      "tur": "centik",
      "a": "C",
      "b": "D",
      "n": 1
     },
     {
      "id": "cDA",
      "tur": "centik",
      "a": "D",
      "b": "A",
      "n": 1
     },
     {
      "id": "cCE",
      "tur": "centik",
      "a": "C",
      "b": "E",
      "n": 1
     },
     {
      "id": "cBE",
      "tur": "centik",
      "a": "B",
      "b": "E",
      "n": 1
     },
     {
      "id": "aDAB",
      "tur": "aci",
      "a": "D",
      "v": "A",
      "c": "B",
      "metin": "90"
     },
     {
      "id": "aAFB",
      "tur": "aci",
      "a": "A",
      "v": "F",
      "c": "B",
      "metin": "x"
     }
    ],
    "olcek": null,
    "uyduruldu": true
   },
   "cozum": "<p>Karenin ve eşkenar üçgenin kenarları ortak BC kenarı üzerinden eşittir: |AB| = |BC| = |BE|. Yani <b>ABE üçgeni ikizkenardır</b>.</p>\n<p>B köşesindeki açı: s(ABE) = s(ABC) + s(CBE) = 90° + 60° = 150°. İkizkenar üçgende taban açıları eşit olduğundan s(BAE) = s(BEA) = (180° − 150°) / 2 = 15°.</p>\n<p>[BD] karenin köşegeni, B açısını ikiye böler: s(ABD) = 45°.</p>\n<p>ABF üçgeninde: x = 180° − s(FAB) − s(ABF) = 180° − 15° − 45° = <b>120°</b>.</p>\n<p><i>Bir adım ileri:</i> Eşkenar üçgeni karenin <b>içine</b> çizseydik s(BAE) = 75° olurdu. O zaman [AE] ile [BD] arasındaki s(AFB) kaç derece olur? (Cevap: 60°)</p>",
   "cevapAcik": "120",
   "esin": "TÜBİTAK Ortaokul 1. aşama tarzında özgün soru",
   "hazirlayan": "Master Class",
   "svg": {
    "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"250\" y1=\"550\" x2=\"550\" y2=\"550\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"550\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"250\" x2=\"250\" y2=\"550\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"250\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"250\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"550\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"402\" y1=\"541\" x2=\"398\" y2=\"559\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"541\" y1=\"398\" x2=\"559\" y2=\"402\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"398\" y1=\"259\" x2=\"402\" y2=\"241\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"259\" y1=\"402\" x2=\"241\" y2=\"398\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"686.1360465174171\" y1=\"318.2057674307726\" x2=\"673.6719534825829\" y2=\"331.7942325692274\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"677.1360563606008\" y1=\"466.2057696181468\" x2=\"682.6719436393992\" y2=\"483.7942303818532\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M250 534 L266 534 L266 550\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M461.971464530221 493.2024556999308 A25.5 25.5 0 0 0 504.63379713751004 504.63379713751004\" fill=\"none\" stroke=\"#ff6fa0\" stroke-width=\"2.4\"/><text x=\"476.12039958116617\" y=\"525.7225692951998\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><circle cx=\"250\" cy=\"550\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"232.7180941400443\" y=\"560.0665649477678\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"550\" cy=\"550\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"558.8894419487407\" y=\"567.9158539243869\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"550\" cy=\"250\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"557.5723239174596\" y=\"231.48892465335769\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"250\" cy=\"250\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"233.66560963708753\" y=\"238.45930281690084\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"809.808\" cy=\"400\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"829.7885537348808\" y=\"399.11825601927836\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"486.6025742172531\" cy=\"486.6025742172531\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"487.6728252033783\" y=\"506.5739177581043\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
    "kutu": {
     "x": 180,
     "y": 180,
     "w": 699.808,
     "h": 440
    }
   },
   "adimlar": [
    {
     "baslik": "Eşit kenarları birleştir",
     "metin": "<p>Kare ile eşkenar üçgen [BC] kenarını paylaşır: |AB| = |BC| = |BE|. Yani <b>ABE ikizkenar</b>. B köşesinde s(ABE) = 90° + 60° = <b>150°</b>.</p>",
     "ekle": [
      {
       "id": "n_ABE",
       "tur": "aci",
       "a": "A",
       "v": "B",
       "c": "E",
       "metin": "150"
      }
     ],
     "vurgu": [
      "cAB",
      "cBC",
      "cBE"
     ],
     "bolge": [
      [
       "A",
       "B",
       "E"
      ]
     ],
     "gizle": [
      "aAFB"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"250,550 550,550 809.808,400\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"250\" y1=\"550\" x2=\"550\" y2=\"550\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"550\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"250\" x2=\"250\" y2=\"550\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"250\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"250\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"550\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"402\" y1=\"541\" x2=\"398\" y2=\"559\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"541\" y1=\"398\" x2=\"559\" y2=\"402\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"398\" y1=\"259\" x2=\"402\" y2=\"241\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"259\" y1=\"402\" x2=\"241\" y2=\"398\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"686.1360465174171\" y1=\"318.2057674307726\" x2=\"673.6719534825829\" y2=\"331.7942325692274\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"677.1360563606008\" y1=\"466.2057696181468\" x2=\"682.6719436393992\" y2=\"483.7942303818532\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M250 534 L266 534 L266 550\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M520 550 A30 30 0 0 1 575.9807715851343 535.0000164053064\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"538.353156693691\" y=\"506.5333341398459\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">150°</text><circle cx=\"250\" cy=\"550\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"232.7180941400443\" y=\"560.0665649477678\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"550\" cy=\"550\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"558.8894419487407\" y=\"567.9158539243869\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"550\" cy=\"250\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"557.5723239174596\" y=\"231.48892465335769\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"250\" cy=\"250\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"233.66560963708753\" y=\"238.45930281690084\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"809.808\" cy=\"400\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"829.7885537348808\" y=\"399.11825601927836\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"486.6025742172531\" cy=\"486.6025742172531\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"487.6728252033783\" y=\"506.5739177581043\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
      "kutu": {
       "x": 180,
       "y": 180,
       "w": 699.808,
       "h": 440
      }
     }
    },
    {
     "baslik": "Taban açıları",
     "metin": "<p>İkizkenar üçgende taban açıları eşittir: s(BAE) = s(BEA) = (180° − 150°) / 2 = <b>15°</b>.</p>",
     "ekle": [
      {
       "id": "n_BAE",
       "tur": "aci",
       "a": "B",
       "v": "A",
       "c": "E",
       "metin": "15"
      },
      {
       "id": "n_BEA",
       "tur": "aci",
       "a": "B",
       "v": "E",
       "c": "A",
       "metin": "15"
      }
     ],
     "vurgu": [
      "AE"
     ],
     "bolge": [
      [
       "A",
       "B",
       "E"
      ]
     ],
     "gizle": [
      "aAFB"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"250,550 550,550 809.808,400\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"250\" y1=\"550\" x2=\"550\" y2=\"550\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"550\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"250\" x2=\"250\" y2=\"550\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"250\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"250\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"550\" x2=\"809.808\" y2=\"400\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"402\" y1=\"541\" x2=\"398\" y2=\"559\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"541\" y1=\"398\" x2=\"559\" y2=\"402\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"398\" y1=\"259\" x2=\"402\" y2=\"241\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"259\" y1=\"402\" x2=\"241\" y2=\"398\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"686.1360465174171\" y1=\"318.2057674307726\" x2=\"673.6719534825829\" y2=\"331.7942325692274\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"677.1360563606008\" y1=\"466.2057696181468\" x2=\"682.6719436393992\" y2=\"483.7942303818532\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M250 534 L266 534 L266 550\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M520 550 A30 30 0 0 1 575.9807715851343 535.0000164053064\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"538.353156693691\" y=\"506.5333341398459\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">150°</text><path d=\"M322 550 A72 72 0 0 0 319.5466626457378 531.3650405194984\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"343.1958180070977\" y=\"537.730545815403\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">15°</text><path d=\"M747.4541481956776 435.9999606272646 A72 72 0 0 1 740.2613373542622 418.63495948050166\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"722.9633095436376\" y=\"435.9722078768957\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">15°</text><circle cx=\"250\" cy=\"550\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"232.7180941400443\" y=\"560.0665649477678\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"550\" cy=\"550\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"558.8894419487407\" y=\"567.9158539243869\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"550\" cy=\"250\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"557.5723239174596\" y=\"231.48892465335769\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"250\" cy=\"250\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"233.66560963708753\" y=\"238.45930281690084\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"809.808\" cy=\"400\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"829.7885537348808\" y=\"399.11825601927836\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"486.6025742172531\" cy=\"486.6025742172531\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"487.6728252033783\" y=\"506.5739177581043\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
      "kutu": {
       "x": 180,
       "y": 180,
       "w": 699.808,
       "h": 440
      }
     }
    },
    {
     "baslik": "Köşegen açıyı ikiye böler",
     "metin": "<p>[BD] karenin köşegenidir ve B açısını ikiye böler: s(ABD) = <b>45°</b>.</p>",
     "ekle": [
      {
       "id": "n_ABD",
       "tur": "aci",
       "a": "A",
       "v": "B",
       "c": "D",
       "metin": "45"
      }
     ],
     "vurgu": [
      "BD"
     ],
     "gizle": [
      "n_ABE",
      "n_BEA",
      "aAFB"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"250\" y1=\"550\" x2=\"550\" y2=\"550\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"550\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"250\" x2=\"250\" y2=\"550\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"250\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"250\" y2=\"250\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"550\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"402\" y1=\"541\" x2=\"398\" y2=\"559\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"541\" y1=\"398\" x2=\"559\" y2=\"402\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"398\" y1=\"259\" x2=\"402\" y2=\"241\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"259\" y1=\"402\" x2=\"241\" y2=\"398\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"686.1360465174171\" y1=\"318.2057674307726\" x2=\"673.6719534825829\" y2=\"331.7942325692274\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"677.1360563606008\" y1=\"466.2057696181468\" x2=\"682.6719436393992\" y2=\"483.7942303818532\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M250 534 L266 534 L266 550\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M322 550 A72 72 0 0 0 319.5466626457378 531.3650405194984\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"343.1958180070977\" y=\"537.730545815403\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">15°</text><path d=\"M510 550 A40 40 0 0 1 521.7157287525381 521.7157287525381\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"492.7194689843002\" y=\"526.2736271933644\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">45°</text><circle cx=\"250\" cy=\"550\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"232.7180941400443\" y=\"560.0665649477678\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"550\" cy=\"550\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"558.8894419487407\" y=\"567.9158539243869\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"550\" cy=\"250\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"557.5723239174596\" y=\"231.48892465335769\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"250\" cy=\"250\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"233.66560963708753\" y=\"238.45930281690084\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"809.808\" cy=\"400\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"829.7885537348808\" y=\"399.11825601927836\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"486.6025742172531\" cy=\"486.6025742172531\" r=\"5.5\" fill=\"#ff7a72\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"487.6728252033783\" y=\"506.5739177581043\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
      "kutu": {
       "x": 180,
       "y": 180,
       "w": 699.808,
       "h": 440
      }
     }
    },
    {
     "baslik": "ABF üçgeni",
     "metin": "<p>ABF üçgeninde iki açı biliniyor: x = 180° − 15° − 45° = <b>120°</b>.</p>",
     "ekle": [
      {
       "id": "n_x",
       "tur": "aci",
       "a": "A",
       "v": "F",
       "c": "B",
       "metin": "120"
      }
     ],
     "vurgu": [
      "F"
     ],
     "gizle": [
      "n_ABE",
      "n_BEA",
      "aAFB",
      "n_ABD"
     ],
     "bolge": [
      [
       "A",
       "B",
       "F"
      ]
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"250,550 550,550 486.6025742172531,486.6025742172531\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"250\" y1=\"550\" x2=\"550\" y2=\"550\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"550\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"250\" x2=\"250\" y2=\"550\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"250\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"550\" x2=\"250\" y2=\"250\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"550\" x2=\"809.808\" y2=\"400\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"402\" y1=\"541\" x2=\"398\" y2=\"559\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"541\" y1=\"398\" x2=\"559\" y2=\"402\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"398\" y1=\"259\" x2=\"402\" y2=\"241\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"259\" y1=\"402\" x2=\"241\" y2=\"398\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"686.1360465174171\" y1=\"318.2057674307726\" x2=\"673.6719534825829\" y2=\"331.7942325692274\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"677.1360563606008\" y1=\"466.2057696181468\" x2=\"682.6719436393992\" y2=\"483.7942303818532\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M250 534 L266 534 L266 550\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><path d=\"M322 550 A72 72 0 0 0 319.5466626457378 531.3650405194984\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"343.1958180070977\" y=\"537.730545815403\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">15°</text><path d=\"M457.62479811486236 494.36714066746214 A30 30 0 0 0 507.81577765284953 507.81577765284953\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"474.95571351048983\" y=\"530.0692354149717\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">120°</text><circle cx=\"250\" cy=\"550\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"232.7180941400443\" y=\"560.0665649477678\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"550\" cy=\"550\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"558.8894419487407\" y=\"567.9158539243869\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"550\" cy=\"250\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"557.5723239174596\" y=\"231.48892465335769\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"250\" cy=\"250\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"233.66560963708753\" y=\"238.45930281690084\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">D</text><circle cx=\"809.808\" cy=\"400\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"829.7885537348808\" y=\"399.11825601927836\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text><circle cx=\"486.6025742172531\" cy=\"486.6025742172531\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"487.6728252033783\" y=\"506.5739177581043\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">F</text>",
      "kutu": {
       "x": 180,
       "y": 180,
       "w": 699.808,
       "h": 440
      }
     }
    }
   ]
  },
  {
   "id": "ayin-2026-09",
   "hafta": "2026-09",
   "tur": "geometri",
   "baslik": "Ayın Olimpiyat Sorusu",
   "seviye": "Ortaokul 7–8 · Lise",
   "konu": [
    "Geometri",
    "Açı",
    "Sinüs teoremi"
   ],
   "zorluk": 3,
   "baslangic": "2026-09-29",
   "cozumTarihi": "2026-09-29",
   "etiket": "Eylül 2026 · Ayın sorusu",
   "metin": "ABC bir üçgen; B, P, C noktaları doğrusal. |AP| = |PC| ve |AC| = |BP|, m(ACB) = 20° olmak üzere m(ABC) = x kaç derecedir?",
   "ipuclari": [
    "APC üçgeni ikizkenar: m(PAC) kaç derece?",
    "m(APB) dış açıdır. Kaç derece?",
    "APB üçgeninde |BP| = |AC| bilgisini kullan: sinüs teoremi ya da uygun bir yardımcı üçgen."
   ],
   "cevapMetin": "30",
   "birim": "°",
   "sekil": {
    "nesne": [
     {
      "id": "A",
      "tur": "nokta",
      "ad": "A",
      "x": 486.167,
      "y": 337.717
     },
     {
      "id": "B",
      "tur": "nokta",
      "ad": "B",
      "x": 175.702,
      "y": 489.717
     },
     {
      "id": "C",
      "tur": "nokta",
      "ad": "C",
      "x": 948.13,
      "y": 542.567
     },
     {
      "id": "AB",
      "tur": "parca",
      "p": "A",
      "q": "B"
     },
     {
      "id": "BC",
      "tur": "parca",
      "p": "B",
      "q": "C"
     },
     {
      "id": "AC",
      "tur": "parca",
      "p": "A",
      "q": "C"
     },
     {
      "id": "P",
      "tur": "nokta",
      "ad": "P",
      "uzerinde": "BC",
      "t": 0.652703644664925
     },
     {
      "id": "AP",
      "tur": "parca",
      "p": "A",
      "q": "P"
     },
     {
      "id": "cAP",
      "tur": "centik",
      "a": "A",
      "b": "P",
      "n": 1
     },
     {
      "id": "cPC",
      "tur": "centik",
      "a": "P",
      "b": "C",
      "n": 1
     },
     {
      "id": "cAC",
      "tur": "centik",
      "a": "A",
      "b": "C",
      "n": 2
     },
     {
      "id": "cBP",
      "tur": "centik",
      "a": "B",
      "b": "P",
      "n": 2
     },
     {
      "id": "aACB",
      "tur": "aci",
      "a": "A",
      "v": "C",
      "c": "B",
      "metin": "20"
     },
     {
      "id": "aABC",
      "tur": "aci",
      "a": "A",
      "v": "B",
      "c": "C",
      "metin": "x"
     }
    ],
    "olcek": 40,
    "uyduruldu": true
   },
   "cozum": "<p><b>1. Verilenlerden açılar.</b> |AP| = |PC| olduğundan APC ikizkenardır: m(PAC) = m(PCA) = 20°. APB açısı APC üçgeninin dış açısıdır: m(APB) = 20° + 20° = 40°.</p>\n<p><b>2. Ek çizim.</b> |BP| = |AC| eşitliği birbirinden uzak iki parçayı bağlıyor. Onları buluşturmak için CAP üçgeninin bir kopyasını [BP] kenarının üzerine kuralım: BC doğrusunun altında, m(BPE) = 20° ve |PE| = |PA| olacak biçimde bir E noktası alalım.</p>\n<p><b>3. Eşlik.</b> BPE ve CAP üçgenlerinde |BP| = |CA|, |PE| = |AP| ve aradaki açılar m(BPE) = m(CAP) = 20°. Kenar-açı-kenar eşliğinden BPE ≅ CAP. Buradan |BE| = |CP|, m(PBE) = m(ACP) = 20° ve m(BEP) = m(CPA) = 140°.</p>\n<p><b>4. Eşkenar üçgen.</b> m(APE) = m(APB) + m(BPE) = 40° + 20° = 60° ve |PA| = |PE|. Tepe açısı 60° olan ikizkenar üçgen eşkenardır: APE eşkenar, |EA| = |AP| ve m(AEP) = 60°.</p>\n<p><b>5. İkizkenar üçgen.</b> |EB| = |CP| = |AP| = |EA| olduğundan EAB ikizkenardır. Tepe açısı m(BEA) = m(BEP) − m(AEP) = 140° − 60° = 80°; taban açıları m(EBA) = m(EAB) = (180° − 80°) / 2 = 50°.</p>\n<p><b>6. Sonuç.</b> x = m(ABC) = m(EBA) − m(EBP) = 50° − 20° = <b>30°</b>.</p>\n<p><i>Neden bu ek çizim?</i> Eşit iki parça (|BP| ve |AC|) şeklin iki ucunda duruyordu. Birini taşıyıp ötekinin yanına koymak, yani bir üçgeni kopyalamak, olimpiyat geometrisinin en sık kullanılan hamlesidir. E noktası aslında A'nın P etrafında 60° döndürülmüş hâlidir; eşkenar üçgenin ortaya çıkması bu yüzden sürpriz değildir.</p>\n<p><i>Başka bir yol (trigonometri):</i> |AP| = a ise |AC| = |BP| = 2a·cos20°. APB üçgeninde sinüs teoremi sin(140° − x) / sin x = 2cos20° verir; x = 30° bu eşitliği sağlar, çünkü sin110° / sin30° = 2cos20°.</p>\n<p><i>Bir adım ileri:</i> Aynı şekilde m(ACB) = 20° yerine m(ACB) = α alınırsa ek çizim hangi α değerlerinde yine işe yarar? (İpucu: m(APE) = 3α olur; eşkenarlık için 3α = 60° gerekir.)</p>",
   "cevapAcik": "30",
   "neden": "Bu soruda iki eşitlik var: |AP| = |PC| bir ikizkenar üçgen kurar, |AC| = |BP| ise birbirinden uzak iki parçayı bağlar. Olimpiyat sorularının çoğu böyledir: bilgiler şeklin farklı köşelerine dağılmıştır ve onları buluşturan bir yardımcı çizgi ya da üçgen gerekir.",
   "elYazisi": "assets/img/ayin/2026-09.jpg",
   "esin": "Öğretmenin el yazısıyla hazırladığı soru",
   "hazirlayan": "Muhsin ENGİN",
   "svg": {
    "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"175.702\" y2=\"489.717\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"679.8685708412388\" y2=\"524.2123876205413\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"590.700763490528\" y1=\"425.86843557728207\" x2=\"575.3348073507108\" y2=\"436.06095204325925\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"816.608969639132\" y1=\"524.5472083972409\" x2=\"811.3896012021066\" y2=\"542.2321792233006\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"719.8826472276176\" y1=\"431.50924615561684\" x2=\"708.9294280866388\" y2=\"446.3425529497777\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"725.3675719133612\" y1=\"433.9414470502223\" x2=\"714.4143527723825\" y2=\"448.77475384438316\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"427.4019671513335\" y1=\"497.9174253216918\" x2=\"422.1825987143081\" y2=\"515.6023961477515\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"433.3879721269307\" y1=\"498.3269914727898\" x2=\"428.1686036899053\" y2=\"516.0119622988495\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M892.1837682054143 517.7585508750249 A61.2 61.2 0 0 0 887.0727492489083 538.3894252588005\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"867.3713147058412\" y=\"522.5601324401091\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M221.50705223099095 467.29138700300956 A51.000107138854084 51.000107138854084 0 0 1 226.5831491815287 493.19831959774086\" fill=\"none\" stroke=\"#ff6fa0\" stroke-width=\"2.4\"/><text x=\"247.33993678139805\" y=\"475.6805597109314\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><circle cx=\"486.167\" cy=\"337.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"475.4420023498884\" y=\"320.83581445498857\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"175.702\" cy=\"489.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"155.71857571995724\" y=\"490.53109707271136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"948.13\" cy=\"542.567\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"967.8008102031006\" y=\"546.1807551042638\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"679.8685708412388\" cy=\"524.2123876205413\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"697.9573409912368\" y=\"532.7444679331345\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text>",
    "kutu": {
     "x": 105.702,
     "y": 267.717,
     "w": 912.428,
     "h": 344.85
    }
   },
   "adimlar": [
    {
     "baslik": "Verilenlerden açılar",
     "metin": "<p>|AP| = |PC| olduğundan <b>APC ikizkenar</b>: m(PAC) = m(PCA) = 20°.</p><p>APB açısı bu üçgenin dış açısıdır: m(APB) = 20° + 20° = <b>40°</b>.</p>",
     "ekle": [
      {
       "id": "n_PAC",
       "tur": "aci",
       "a": "P",
       "v": "A",
       "c": "C",
       "metin": "20"
      },
      {
       "id": "n_APB",
       "tur": "aci",
       "a": "A",
       "v": "P",
       "c": "B",
       "metin": "40"
      }
     ],
     "vurgu": [
      "cAP",
      "cPC"
     ],
     "bolge": [
      [
       "A",
       "P",
       "C"
      ]
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"486.167,337.717 679.8685708412388,524.2123876205413 948.13,542.567\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"175.702\" y2=\"489.717\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"679.8685708412388\" y2=\"524.2123876205413\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"590.700763490528\" y1=\"425.86843557728207\" x2=\"575.3348073507108\" y2=\"436.06095204325925\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"816.608969639132\" y1=\"524.5472083972409\" x2=\"811.3896012021066\" y2=\"542.2321792233006\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"719.8826472276176\" y1=\"431.50924615561684\" x2=\"708.9294280866388\" y2=\"446.3425529497777\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"725.3675719133612\" y1=\"433.9414470502223\" x2=\"714.4143527723825\" y2=\"448.77475384438316\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"427.4019671513335\" y1=\"497.9174253216918\" x2=\"422.1825987143081\" y2=\"515.6023961477515\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"433.3879721269307\" y1=\"498.3269914727898\" x2=\"428.1686036899053\" y2=\"516.0119622988495\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M892.1837682054143 517.7585508750249 A61.2 61.2 0 0 0 887.0727492489083 538.3894252588005\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"867.3713147058412\" y=\"522.5601324401091\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M221.50705223099095 467.29138700300956 A51.000107138854084 51.000107138854084 0 0 1 226.5831491815287 493.19831959774086\" fill=\"none\" stroke=\"#ff6fa0\" stroke-width=\"2.4\"/><text x=\"247.33993678139805\" y=\"475.6805597109314\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><path d=\"M538.0343432593347 387.65474827941625 A72 72 0 0 0 551.9860962289245 366.90341073526486\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"564.1752173488\" y=\"390.1642880715712\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M647.4515169633185 493.00132927845993 A44.99995049949276 44.99995049949276 0 0 0 634.9735829093067 521.1406448662618\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"618.6202992542432\" y=\"497.0528111411464\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">40°</text><circle cx=\"486.167\" cy=\"337.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"475.4420023498884\" y=\"320.83581445498857\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"175.702\" cy=\"489.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"155.71857571995724\" y=\"490.53109707271136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"948.13\" cy=\"542.567\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"967.8008102031006\" y=\"546.1807551042638\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"679.8685708412388\" cy=\"524.2123876205413\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"697.9573409912368\" y=\"532.7444679331345\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text>",
      "kutu": {
       "x": 105.702,
       "y": 267.717,
       "w": 912.428,
       "h": 400.9981749117345
      }
     }
    },
    {
     "baslik": "Ek çizim: üçgeni kopyala",
     "metin": "<p>|BP| = |AC| eşitliği iki uzak parçayı bağlıyor. CAP üçgeninin bir kopyasını [BP] üzerine kuralım: BC'nin altında <b>m(BPE) = 20°</b> ve <b>|PE| = |PA|</b> olacak biçimde E noktasını al; E'yi B'ye birleştir.</p>",
     "ekle": [
      {
       "id": "E",
       "tur": "nokta",
       "ad": "E",
       "turet": "dondur",
       "m": "P",
       "a": "A",
       "derece": 60
      },
      {
       "id": "PE",
       "tur": "parca",
       "p": "P",
       "q": "E"
      },
      {
       "id": "BE",
       "tur": "parca",
       "p": "B",
       "q": "E"
      },
      {
       "id": "n_BPE",
       "tur": "aci",
       "a": "B",
       "v": "P",
       "c": "E",
       "metin": "20"
      },
      {
       "id": "cPE",
       "tur": "centik",
       "a": "P",
       "b": "E",
       "n": 1
      }
     ],
     "bolge": [
      [
       "B",
       "P",
       "E"
      ],
      [
       "C",
       "A",
       "P"
      ]
     ],
     "bolgeRenk": [
      "#ffb04a",
      "#5fd39d"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"175.702,489.717 679.8685708412388,524.2123876205413 421.50804205260465,598.7151749117345\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"948.13,542.567 486.167,337.717 679.8685708412388,524.2123876205413\" fill=\"#5fd39d\" fill-opacity=\".22\" stroke=\"#5fd39d\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"175.702\" y2=\"489.717\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"679.8685708412388\" y2=\"524.2123876205413\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"679.8685708412388\" y1=\"524.2123876205413\" x2=\"421.50804205260465\" y2=\"598.7151749117345\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"421.50804205260465\" y2=\"598.7151749117345\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"590.700763490528\" y1=\"425.86843557728207\" x2=\"575.3348073507108\" y2=\"436.06095204325925\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"816.608969639132\" y1=\"524.5472083972409\" x2=\"811.3896012021066\" y2=\"542.2321792233006\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"719.8826472276176\" y1=\"431.50924615561684\" x2=\"708.9294280866388\" y2=\"446.3425529497777\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"725.3675719133612\" y1=\"433.9414470502223\" x2=\"714.4143527723825\" y2=\"448.77475384438316\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"427.4019671513335\" y1=\"497.9174253216918\" x2=\"422.1825987143081\" y2=\"515.6023961477515\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"433.3879721269307\" y1=\"498.3269914727898\" x2=\"428.1686036899053\" y2=\"516.0119622988495\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"551.2603065059812\" y1=\"570.6655645678917\" x2=\"550.1163063878622\" y2=\"552.261997964384\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M892.1837682054143 517.7585508750249 A61.2 61.2 0 0 0 887.0727492489083 538.3894252588005\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"867.3713147058412\" y=\"522.5601324401091\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M221.50705223099095 467.29138700300956 A51.000107138854084 51.000107138854084 0 0 1 226.5831491815287 493.19831959774086\" fill=\"none\" stroke=\"#ff6fa0\" stroke-width=\"2.4\"/><text x=\"247.33993678139805\" y=\"475.6805597109314\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><path d=\"M538.0343432593347 387.65474827941625 A72 72 0 0 0 551.9860962289245 366.90341073526486\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"564.1752173488\" y=\"390.1642880715712\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M647.4515169633185 493.00132927845993 A44.99995049949276 44.99995049949276 0 0 0 634.9735829093067 521.1406448662618\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"618.6202992542432\" y=\"497.0528111411464\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">40°</text><path d=\"M608.036511134072 519.2975938073655 A72 72 0 0 0 610.6875405938043 544.1619503702246\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"586.3983427847525\" y=\"534.1781523713482\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><circle cx=\"486.167\" cy=\"337.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"475.4420023498884\" y=\"320.83581445498857\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"175.702\" cy=\"489.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"155.71857571995724\" y=\"490.53109707271136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"948.13\" cy=\"542.567\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"967.8008102031006\" y=\"546.1807551042638\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"679.8685708412388\" cy=\"524.2123876205413\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"697.9573409912368\" y=\"532.7444679331345\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text><circle cx=\"421.50804205260465\" cy=\"598.7151749117345\" r=\"8\" fill=\"#ffb04a\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"406.11170219860094\" y=\"611.4804684492924\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text>",
      "kutu": {
       "x": 105.702,
       "y": 267.717,
       "w": 912.428,
       "h": 400.9981749117345
      }
     }
    },
    {
     "baslik": "Eşlik: BPE ≅ CAP",
     "metin": "<p>|BP| = |CA|, |PE| = |AP| ve aradaki açılar 20°: <b>kenar-açı-kenar</b> eşliği. Buradan |BE| = |CP|, m(PBE) = 20° ve m(BEP) = 140°.</p>",
     "ekle": [
      {
       "id": "cBE",
       "tur": "centik",
       "a": "B",
       "b": "E",
       "n": 1
      },
      {
       "id": "n_PBE",
       "tur": "aci",
       "a": "P",
       "v": "B",
       "c": "E",
       "metin": "20"
      }
     ],
     "vurgu": [
      "BE",
      "cPC"
     ],
     "bolge": [
      [
       "B",
       "P",
       "E"
      ],
      [
       "C",
       "A",
       "P"
      ]
     ],
     "bolgeRenk": [
      "#ffb04a",
      "#5fd39d"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"175.702,489.717 679.8685708412388,524.2123876205413 421.50804205260465,598.7151749117345\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><polygon points=\"948.13,542.567 486.167,337.717 679.8685708412388,524.2123876205413\" fill=\"#5fd39d\" fill-opacity=\".22\" stroke=\"#5fd39d\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"175.702\" y2=\"489.717\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"679.8685708412388\" y2=\"524.2123876205413\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"679.8685708412388\" y1=\"524.2123876205413\" x2=\"421.50804205260465\" y2=\"598.7151749117345\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"421.50804205260465\" y2=\"598.7151749117345\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"590.700763490528\" y1=\"425.86843557728207\" x2=\"575.3348073507108\" y2=\"436.06095204325925\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"816.608969639132\" y1=\"524.5472083972409\" x2=\"811.3896012021066\" y2=\"542.2321792233006\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"719.8826472276176\" y1=\"431.50924615561684\" x2=\"708.9294280866388\" y2=\"446.3425529497777\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"725.3675719133612\" y1=\"433.9414470502223\" x2=\"714.4143527723825\" y2=\"448.77475384438316\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"427.4019671513335\" y1=\"497.9174253216918\" x2=\"422.1825987143081\" y2=\"515.6023961477515\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"433.3879721269307\" y1=\"498.3269914727898\" x2=\"428.1686036899053\" y2=\"516.0119622988495\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"551.2603065059812\" y1=\"570.6655645678917\" x2=\"550.1163063878622\" y2=\"552.261997964384\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"304.0816172876942\" y1=\"536.7994242310936\" x2=\"293.12842476491045\" y2=\"551.6327506806408\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M892.1837682054143 517.7585508750249 A61.2 61.2 0 0 0 887.0727492489083 538.3894252588005\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"867.3713147058412\" y=\"522.5601324401091\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M221.50705223099095 467.29138700300956 A51.000107138854084 51.000107138854084 0 0 1 226.5831491815287 493.19831959774086\" fill=\"none\" stroke=\"#ff6fa0\" stroke-width=\"2.4\"/><text x=\"247.33993678139805\" y=\"475.6805597109314\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><path d=\"M538.0343432593347 387.65474827941625 A72 72 0 0 0 551.9860962289245 366.90341073526486\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"564.1752173488\" y=\"390.1642880715712\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M647.4515169633185 493.00132927845993 A44.99995049949276 44.99995049949276 0 0 0 634.9735829093067 521.1406448662618\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"618.6202992542432\" y=\"497.0528111411464\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">40°</text><path d=\"M608.036511134072 519.2975938073655 A72 72 0 0 0 610.6875405938043 544.1619503702246\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"586.3983427847525\" y=\"534.1781523713482\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M247.53405970716676 494.6317938131758 A72 72 0 0 1 241.5211486034554 518.9032926237002\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"266.94380414717483\" y=\"512.3208310020357\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><circle cx=\"486.167\" cy=\"337.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"475.4420023498884\" y=\"320.83581445498857\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"175.702\" cy=\"489.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"155.71857571995724\" y=\"490.53109707271136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"948.13\" cy=\"542.567\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"967.8008102031006\" y=\"546.1807551042638\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"679.8685708412388\" cy=\"524.2123876205413\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"697.9573409912368\" y=\"532.7444679331345\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text><circle cx=\"421.50804205260465\" cy=\"598.7151749117345\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"406.11170219860094\" y=\"611.4804684492924\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text>",
      "kutu": {
       "x": 105.702,
       "y": 267.717,
       "w": 912.428,
       "h": 400.9981749117345
      }
     }
    },
    {
     "baslik": "Eşkenar üçgen",
     "metin": "<p>m(APE) = 40° + 20° = 60° ve |PA| = |PE|. Tepe açısı 60° olan ikizkenar üçgen eşkenardır: <b>APE eşkenar</b>, |EA| = |AP| ve m(AEP) = 60°.</p>",
     "ekle": [
      {
       "id": "EA",
       "tur": "parca",
       "p": "E",
       "q": "A"
      },
      {
       "id": "cEA",
       "tur": "centik",
       "a": "E",
       "b": "A",
       "n": 1
      },
      {
       "id": "n_APE",
       "tur": "aci",
       "a": "A",
       "v": "P",
       "c": "E",
       "metin": "60"
      }
     ],
     "vurgu": [
      "PE",
      "cAP",
      "cPE"
     ],
     "bolge": [
      [
       "A",
       "P",
       "E"
      ]
     ],
     "gizle": [
      "n_APB",
      "n_BPE"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"486.167,337.717 679.8685708412388,524.2123876205413 421.50804205260465,598.7151749117345\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"175.702\" y2=\"489.717\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"679.8685708412388\" y2=\"524.2123876205413\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"679.8685708412388\" y1=\"524.2123876205413\" x2=\"421.50804205260465\" y2=\"598.7151749117345\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"421.50804205260465\" y2=\"598.7151749117345\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"421.50804205260465\" y1=\"598.7151749117345\" x2=\"486.167\" y2=\"337.717\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"590.700763490528\" y1=\"425.86843557728207\" x2=\"575.3348073507108\" y2=\"436.06095204325925\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"816.608969639132\" y1=\"524.5472083972409\" x2=\"811.3896012021066\" y2=\"542.2321792233006\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"719.8826472276176\" y1=\"431.50924615561684\" x2=\"708.9294280866388\" y2=\"446.3425529497777\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"725.3675719133612\" y1=\"433.9414470502223\" x2=\"714.4143527723825\" y2=\"448.77475384438316\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"427.4019671513335\" y1=\"497.9174253216918\" x2=\"422.1825987143081\" y2=\"515.6023961477515\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"433.3879721269307\" y1=\"498.3269914727898\" x2=\"428.1686036899053\" y2=\"516.0119622988495\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"551.2603065059812\" y1=\"570.6655645678917\" x2=\"550.1163063878622\" y2=\"552.261997964384\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"304.0816172876942\" y1=\"536.7994242310936\" x2=\"293.12842476491045\" y2=\"551.6327506806408\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"445.58254289733424\" y1=\"464.11056238710205\" x2=\"462.09249915527033\" y2=\"472.3216125246324\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M892.1837682054143 517.7585508750249 A61.2 61.2 0 0 0 887.0727492489083 538.3894252588005\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"867.3713147058412\" y=\"522.5601324401091\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M221.50705223099095 467.29138700300956 A51.000107138854084 51.000107138854084 0 0 1 226.5831491815287 493.19831959774086\" fill=\"none\" stroke=\"#ff6fa0\" stroke-width=\"2.4\"/><text x=\"247.33993678139805\" y=\"475.6805597109314\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff6fa0\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">x</text><path d=\"M538.0343432593347 387.65474827941625 A72 72 0 0 0 551.9860962289245 366.90341073526486\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"564.1752173488\" y=\"390.1642880715712\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M247.53405970716676 494.6317938131758 A72 72 0 0 1 241.5211486034554 518.9032926237002\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"266.94380414717483\" y=\"512.3208310020357\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M651.0533801416084 496.46919413197674 A40 40 0 0 0 641.4346651482197 535.295478037032\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"619.6878307884031\" y=\"509.3033793807887\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><circle cx=\"486.167\" cy=\"337.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"475.4420023498884\" y=\"320.83581445498857\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"175.702\" cy=\"489.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"155.71857571995724\" y=\"490.53109707271136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"948.13\" cy=\"542.567\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"967.8008102031006\" y=\"546.1807551042638\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"679.8685708412388\" cy=\"524.2123876205413\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"697.9573409912368\" y=\"532.7444679331345\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text><circle cx=\"421.50804205260465\" cy=\"598.7151749117345\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"406.11170219860094\" y=\"611.4804684492924\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text>",
      "kutu": {
       "x": 105.702,
       "y": 267.717,
       "w": 912.428,
       "h": 400.9981749117345
      }
     }
    },
    {
     "baslik": "İkizkenar EAB",
     "metin": "<p>|EB| = |AP| = |EA|: <b>EAB ikizkenar</b>. m(BEA) = 140° − 60° = 80°, taban açıları (180° − 80°) / 2 = <b>50°</b>.</p>",
     "ekle": [
      {
       "id": "n_BEA",
       "tur": "aci",
       "a": "B",
       "v": "E",
       "c": "A",
       "metin": "80"
      },
      {
       "id": "n_EBA",
       "tur": "aci",
       "a": "E",
       "v": "B",
       "c": "A",
       "metin": "50"
      },
      {
       "id": "n_AEP",
       "tur": "aci",
       "a": "A",
       "v": "E",
       "c": "P",
       "metin": "60"
      }
     ],
     "vurgu": [
      "cBE",
      "cEA",
      "BE",
      "EA"
     ],
     "bolge": [
      [
       "A",
       "B",
       "E"
      ]
     ],
     "gizle": [
      "aABC",
      "n_APE",
      "n_APB"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><polygon points=\"486.167,337.717 175.702,489.717 421.50804205260465,598.7151749117345\" fill=\"#ffb04a\" fill-opacity=\".22\" stroke=\"#ffb04a\" stroke-opacity=\".7\" stroke-width=\"2\" stroke-dasharray=\"6 5\" stroke-linejoin=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"175.702\" y2=\"489.717\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"679.8685708412388\" y2=\"524.2123876205413\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"679.8685708412388\" y1=\"524.2123876205413\" x2=\"421.50804205260465\" y2=\"598.7151749117345\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"421.50804205260465\" y2=\"598.7151749117345\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"421.50804205260465\" y1=\"598.7151749117345\" x2=\"486.167\" y2=\"337.717\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"590.700763490528\" y1=\"425.86843557728207\" x2=\"575.3348073507108\" y2=\"436.06095204325925\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"816.608969639132\" y1=\"524.5472083972409\" x2=\"811.3896012021066\" y2=\"542.2321792233006\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"719.8826472276176\" y1=\"431.50924615561684\" x2=\"708.9294280866388\" y2=\"446.3425529497777\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"725.3675719133612\" y1=\"433.9414470502223\" x2=\"714.4143527723825\" y2=\"448.77475384438316\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"427.4019671513335\" y1=\"497.9174253216918\" x2=\"422.1825987143081\" y2=\"515.6023961477515\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"433.3879721269307\" y1=\"498.3269914727898\" x2=\"428.1686036899053\" y2=\"516.0119622988495\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"551.2603065059812\" y1=\"570.6655645678917\" x2=\"550.1163063878622\" y2=\"552.261997964384\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"304.0816172876942\" y1=\"536.7994242310936\" x2=\"293.12842476491045\" y2=\"551.6327506806408\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"445.58254289733424\" y1=\"464.11056238710205\" x2=\"462.09249915527033\" y2=\"472.3216125246324\" stroke=\"#ffb04a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M892.1837682054143 517.7585508750249 A61.2 61.2 0 0 0 887.0727492489083 538.3894252588005\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"867.3713147058412\" y=\"522.5601324401091\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M538.0343432593347 387.65474827941625 A72 72 0 0 0 551.9860962289245 366.90341073526486\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"564.1752173488\" y=\"390.1642880715712\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M608.036511134072 519.2975938073655 A72 72 0 0 0 610.6875405938043 544.1619503702246\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"586.3983427847525\" y=\"534.1781523713482\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M247.53405970716676 494.6317938131758 A72 72 0 0 1 241.5211486034554 518.9032926237002\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"266.94380414717483\" y=\"512.3208310020357\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M384.94184838401833 582.5005678985677 A40 40 0 0 1 431.12675704599343 559.8888910066792\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"394.24550122503695\" y=\"543.0307617638418\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">80°</text><path d=\"M212.26819366858632 505.93160701316674 A40 40 0 0 0 211.62745569073496 472.1283208735551\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"237.6908650627326\" y=\"488.5420071343492\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">50°</text><path d=\"M431.12675704599343 559.8888910066792 A40 40 0 0 1 459.9419477456238 587.6320844952438\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"464.5099919598798\" y=\"554.0516293273074\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">60°</text><circle cx=\"486.167\" cy=\"337.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"475.4420023498884\" y=\"320.83581445498857\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"175.702\" cy=\"489.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"155.71857571995724\" y=\"490.53109707271136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"948.13\" cy=\"542.567\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"967.8008102031006\" y=\"546.1807551042638\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"679.8685708412388\" cy=\"524.2123876205413\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"697.9573409912368\" y=\"532.7444679331345\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text><circle cx=\"421.50804205260465\" cy=\"598.7151749117345\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"406.11170219860094\" y=\"611.4804684492924\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text>",
      "kutu": {
       "x": 105.702,
       "y": 267.717,
       "w": 912.428,
       "h": 400.9981749117345
      }
     }
    },
    {
     "baslik": "Sonuç",
     "metin": "<p>x = m(EBA) − m(EBP) = 50° − 20° = <b>30°</b>.</p><p class=\"soluk\">E noktası, A'nın P etrafında 60° döndürülmüş hâlidir. Bu yüzden eşkenar üçgen ortaya çıktı.</p>",
     "ekle": [
      {
       "id": "n_x",
       "tur": "aci",
       "a": "A",
       "v": "B",
       "c": "C",
       "metin": "30"
      }
     ],
     "vurgu": [
      "n_x",
      "n_PBE",
      "BE"
     ],
     "gizle": [
      "aABC",
      "n_BEA",
      "n_AEP",
      "n_APE",
      "n_APB",
      "n_BPE",
      "n_EBA"
     ],
     "svg": {
      "icerik": "<rect x=\"-2000\" y=\"-2000\" width=\"5000\" height=\"4700\" fill=\"#0a1416\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"175.702\" y2=\"489.717\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"948.13\" y2=\"542.567\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"486.167\" y1=\"337.717\" x2=\"679.8685708412388\" y2=\"524.2123876205413\" stroke=\"#eef3ee\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"679.8685708412388\" y1=\"524.2123876205413\" x2=\"421.50804205260465\" y2=\"598.7151749117345\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"175.702\" y1=\"489.717\" x2=\"421.50804205260465\" y2=\"598.7151749117345\" stroke=\"#ffb04a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"421.50804205260465\" y1=\"598.7151749117345\" x2=\"486.167\" y2=\"337.717\" stroke=\"#5fd39d\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 7\"/><line x1=\"590.700763490528\" y1=\"425.86843557728207\" x2=\"575.3348073507108\" y2=\"436.06095204325925\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"816.608969639132\" y1=\"524.5472083972409\" x2=\"811.3896012021066\" y2=\"542.2321792233006\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"719.8826472276176\" y1=\"431.50924615561684\" x2=\"708.9294280866388\" y2=\"446.3425529497777\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"725.3675719133612\" y1=\"433.9414470502223\" x2=\"714.4143527723825\" y2=\"448.77475384438316\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"427.4019671513335\" y1=\"497.9174253216918\" x2=\"422.1825987143081\" y2=\"515.6023961477515\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"433.3879721269307\" y1=\"498.3269914727898\" x2=\"428.1686036899053\" y2=\"516.0119622988495\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"551.2603065059812\" y1=\"570.6655645678917\" x2=\"550.1163063878622\" y2=\"552.261997964384\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"304.0816172876942\" y1=\"536.7994242310936\" x2=\"293.12842476491045\" y2=\"551.6327506806408\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"445.58254289733424\" y1=\"464.11056238710205\" x2=\"462.09249915527033\" y2=\"472.3216125246324\" stroke=\"#5fd39d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M892.1837682054143 517.7585508750249 A61.2 61.2 0 0 0 887.0727492489083 538.3894252588005\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"867.3713147058412\" y=\"522.5601324401091\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M538.0343432593347 387.65474827941625 A72 72 0 0 0 551.9860962289245 366.90341073526486\" fill=\"none\" stroke=\"#ff9a4d\" stroke-width=\"2.4\"/><text x=\"564.1752173488\" y=\"390.1642880715712\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ff9a4d\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M247.53405970716676 494.6317938131758 A72 72 0 0 1 241.5211486034554 518.9032926237002\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"266.94380414717483\" y=\"512.3208310020357\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">20°</text><path d=\"M229.5902967423423 463.3339258858936 A60.00012604571069 60.00012604571069 0 0 1 235.56217550768085 493.81267011498926\" fill=\"none\" stroke=\"#ffb04a\" stroke-width=\"2.4\"/><text x=\"256.1720167707385\" y=\"473.95003857969124\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffb04a\" font-family=\"Onest, sans-serif\" font-weight=\"700\" font-size=\"17\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">30°</text><circle cx=\"486.167\" cy=\"337.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"475.4420023498884\" y=\"320.83581445498857\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">A</text><circle cx=\"175.702\" cy=\"489.717\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"155.71857571995724\" y=\"490.53109707271136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">B</text><circle cx=\"948.13\" cy=\"542.567\" r=\"5.5\" fill=\"#eef3ee\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"967.8008102031006\" y=\"546.1807551042638\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">C</text><circle cx=\"679.8685708412388\" cy=\"524.2123876205413\" r=\"5.5\" fill=\"#8fb3ff\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"697.9573409912368\" y=\"532.7444679331345\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#eef3ee\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">P</text><circle cx=\"421.50804205260465\" cy=\"598.7151749117345\" r=\"5.5\" fill=\"#5fd39d\" stroke=\"#0a1416\" stroke-width=\"2\"/><text x=\"406.11170219860094\" y=\"611.4804684492924\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#5fd39d\" font-family=\"Onest, sans-serif\" font-weight=\"800\" font-size=\"18\" paint-order=\"stroke\" stroke=\"#0a1416\" stroke-width=\"4\">E</text>",
      "kutu": {
       "x": 105.702,
       "y": 267.717,
       "w": 912.428,
       "h": 400.9981749117345
      }
     }
    }
   ]
  }
 ]
};
