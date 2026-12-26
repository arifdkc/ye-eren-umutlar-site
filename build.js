// content/ ve views/ klasörlerinden dist/ klasörüne yayına hazır siteyi üretir.
const fs = require("fs");
const path = require("path");
const ejs = require("ejs");
const matter = require("gray-matter");
const markdownIt = require("markdown-it");
const site = require("./site.config");

const KOK = __dirname;
const DIST = path.join(KOK, "dist");
const BLOG = path.join(KOK, "content", "blog");
const GORSELLER = path.join(KOK, "public", "images");
const markdown = markdownIt({ html: true, linkify: true });
const tarihBicimi = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Ara başlıklara (h2) adres verir ve "Bu yazıda" listesini çıkarır.
function basliklariIsle(html) {
  const basliklar = [];
  const icerik = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_, nitelik, ic) => {
    const id = `bolum-${basliklar.length + 1}`;
    basliklar.push({ id, html: ic.replace(/<[^>]+>/g, "").trim() });
    return `<h2${nitelik.replace(/\s+id="[^"]*"/, "")} id="${id}">${ic}</h2>`;
  });
  return { icerik, basliklar };
}

function yaziyiOku(dosya) {
  const hata = (mesaj) => new Error(`content/blog/${dosya}: ${mesaj}`);
  const { name, ext } = path.parse(dosya);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
    throw hata("dosya adında yalnızca küçük İngilizce harf, rakam ve tire kullanın (örnek: okula-uyum.md)");
  }

  const { data, content } = matter(fs.readFileSync(path.join(BLOG, dosya), "utf8"));
  for (const alan of ["baslik", "ozet", "tarih", "kapak"]) {
    if (!data[alan]) throw hata(`"${alan}" alanı eksik`);
  }

  const tarih = new Date(data.tarih);
  if (Number.isNaN(tarih.getTime())) throw hata('"tarih" 2026-01-31 biçiminde olmalı');

  const gorsel = data.gorsel || data.kapak;
  for (const resim of new Set([data.kapak, gorsel])) {
    if (!fs.existsSync(path.join(GORSELLER, resim))) throw hata(`public/images/${resim} bulunamadı`);
  }

  const govde = ext === ".md" ? `<section class="article-section">${markdown.render(content)}</section>` : content;
  const { icerik, basliklar } = basliklariIsle(govde);
  const kelime = icerik.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;

  return {
    baslik: data.baslik,
    ozet: data.ozet,
    kapak: data.kapak,
    gorsel,
    gorselAciklama: data.gorselAciklama || data.baslik,
    tarih,
    tarihIso: tarih.toISOString().slice(0, 10),
    tarihYazi: tarihBicimi.format(tarih),
    adres: `blog-${name}`,
    icerik,
    basliklar,
    okumaSuresi: Math.max(1, Math.ceil(kelime / 200)),
  };
}

// "<" kaçırılır; böylece yazı başlıkları <script> etiketini kapatamaz.
const jsonLd = (veri) => JSON.stringify({ "@context": "https://schema.org", ...veri }).replace(/</g, "\\u003c");

const okulVerisi = {
  "@type": "Preschool",
  name: site.ad,
  url: `${site.adresUrl}/`,
  image: `${site.adresUrl}/images/okul-bahce.webp`,
  logo: `${site.adresUrl}/images/logo.webp`,
  telephone: site.telefonlar[0].numara,
  email: site.eposta,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Demirtaş Sakarya Mah. Hastane Cad. No:39/A",
    postalCode: "16245",
    addressLocality: "Osmangazi",
    addressRegion: "Bursa",
    addressCountry: "TR",
  },
  sameAs: [site.instagram, site.facebook],
};

site.geziAdresi = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.geziMesaji)}`;

async function sayfaYaz(sablon, dosyaAdi, sayfa, veri = {}) {
  const adres = dosyaAdi === "index" ? "" : dosyaAdi;
  const html = await ejs.renderFile(path.join(KOK, "views", `${sablon}.ejs`), {
    site,
    sayfa: {
      aciklama: site.aciklama,
      tur: "website",
      gorselUrl: `${site.adresUrl}/images/paylasim.jpg`,
      jsonLd: jsonLd(okulVerisi),
      bolum: adres,
      ...sayfa,
      url: `${site.adresUrl}/${adres}`,
    },
    ...veri,
  });
  fs.writeFileSync(path.join(DIST, `${dosyaAdi}.html`), html);
}

async function derle() {
  const yazilar = fs
    .readdirSync(BLOG)
    .filter((d) => /\.(md|html)$/.test(d))
    .map(yaziyiOku)
    .sort((a, b) => b.tarih - a.tarih);

  const tekrar = yazilar.find((y, i) => yazilar.findIndex((z) => z.adres === y.adres) !== i);
  if (tekrar) throw new Error(`content/blog: "${tekrar.adres}" adresini iki dosya kullanıyor`);

  fs.rmSync(DIST, { recursive: true, force: true });
  fs.cpSync(path.join(KOK, "public"), DIST, { recursive: true });

  await sayfaYaz("index", "index", { baslik: `${site.ad} | Demirtaş, Osmangazi, Bursa` }, { yazilar });
  await sayfaYaz("blogs", "blogs", { baslik: `Blog | ${site.kisaAd}`, aciklama: "Çocuk gelişimi, eğitim yaklaşımları ve anaokulu hayatı üzerine yazılar." }, { yazilar });
  await sayfaYaz("okulumuz", "okulumuz", { baslik: `Okulumuz | ${site.kisaAd}`, aciklama: "Yeşeren Umutlar Anaokulu'nun bahçesi, ahşap atölyesi, sınıfı ve girişinden fotoğraflar. Demirtaş, Osmangazi, Bursa." });
  await sayfaYaz("hakkimizda", "hakkimizda", { baslik: `Hakkımızda | ${site.kisaAd}`, aciklama: "Yeşeren Umutlar Anaokulu'nun oyun temelli eğitim anlayışı, öğretmen kadrosu ve hedefleri." });
  await sayfaYaz("iletisim", "iletisim", { baslik: `İletişim | ${site.kisaAd}`, aciklama: `${site.kisaAd} adres, telefon, e-posta ve çalışma saatleri. ${site.adres}` });
  await sayfaYaz("gizlilik-politikasi", "gizlilik-politikasi", { baslik: `Gizlilik Politikası | ${site.kisaAd}` });
  await sayfaYaz("404", "404", { baslik: "Sayfa Bulunamadı" });

  for (const [sira, yazi] of yazilar.entries()) {
    // Okunan yazıdan sonra gelen üç yazı; liste bitince başa döner.
    const digerleri = [...yazilar.slice(sira + 1), ...yazilar.slice(0, sira)].slice(0, 3);
    const gorselUrl = `${site.adresUrl}/images/${yazi.gorsel}`;
    await sayfaYaz(
      "blog-yazi",
      yazi.adres,
      {
        baslik: `${yazi.baslik} | ${site.kisaAd}`,
        aciklama: yazi.ozet,
        tur: "article",
        bolum: "blogs",
        gorselUrl,
        jsonLd: jsonLd({
          "@type": "BlogPosting",
          headline: yazi.baslik,
          description: yazi.ozet,
          image: gorselUrl,
          datePublished: yazi.tarihIso,
          mainEntityOfPage: `${site.adresUrl}/${yazi.adres}`,
          publisher: { "@type": "Preschool", name: site.ad },
        }),
      },
      { yazi, digerleri }
    );
  }

  const adresler = ["", "okulumuz", "blogs", "hakkimizda", "iletisim", "gizlilik-politikasi", ...yazilar.map((y) => y.adres)];
  fs.writeFileSync(
    path.join(DIST, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresler
      .map((a) => `  <url><loc>${site.adresUrl}/${a}</loc></url>`)
      .join("\n")}\n</urlset>\n`
  );
  fs.writeFileSync(path.join(DIST, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.adresUrl}/sitemap.xml\n`);

  console.log(`${yazilar.length} blog yazısı ile site hazır: dist/`);
}

derle().catch((e) => {
  console.error(`Site derlenemedi. ${e.message}`);
  process.exit(1);
});
