// Sitenin genel bilgileri. Telefon, adres veya sosyal medya değişirse yalnızca burayı düzenleyin.
module.exports = {
  ad: "Özel Yeşeren Umutlar Anaokulu",
  kisaAd: "Yeşeren Umutlar Anaokulu",
  aciklama:
    "Özel Bursa Yeşeren Umutlar Anaokulu olarak çocuklarımıza güvenli, sevgi dolu ve kaliteli bir eğitim ortamı sunuyoruz.",

  // Yayın sırasında GitHub Pages adresi SITE_URL ile verilir; bu değer yerel derlemede kullanılır.
  adresUrl: (process.env.SITE_URL || "http://localhost:3000").replace(/\/+$/, ""),

  adres: "Demirtaş Sakarya Mah. Hastane Cad. No:39/A, 16245 Osmangazi/Bursa",
  telefonlar: [
    { yazi: "0536 695 18 41", numara: "+905366951841" },
    { yazi: "0537 411 03 50", numara: "+905374110350" },
  ],
  whatsapp: "905374110350",
  eposta: "ozelyeserenumutlaranaokulu@gmail.com",
  calismaSaatleri: [
    { gun: "Pazartesi - Cumartesi", saat: "07:00 - 19:00" },
    { gun: "Pazar", saat: "Kapalı" },
  ],
  instagram: "https://www.instagram.com/ozelyeserenumutlaranaokulu/",
  facebook: "https://www.facebook.com/profile.php?id=61574826497345",

  gizlilikGuncelleme: "17 Ekim 2025",
  adsenseId: "ca-pub-7023296855001755", // Reklam istemiyorsanız "" yapın.
  analyticsKullan: false,
};
