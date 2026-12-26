# Özel Yeşeren Umutlar Anaokulu

Anaokulunun tanıtım ve blog sitesi. Kullanıcı girişi, veritabanı ve sunucu yoktur; site GitHub Pages üzerinde yayınlanır.

## Yeni blog yazısı eklemek

Bilgisayara bir şey kurmadan, GitHub sitesinden yapılabilir:

1. `public/images` klasörüne kapak görselini yükleyin (**Add file > Upload files**). Yatay bir görsel seçin (en uygunu 1200x675). Dosya adında boşluk ve Türkçe karakter kullanmayın.
2. `content/blog` klasöründe **Add file > Create new file** ile bir dosya açın. Dosya adı yazının adresi olur: `okula-uyum.md` dosyası `/blog-okula-uyum` adresinde yayınlanır.
3. Aşağıdaki şablonu doldurup **Commit changes** düğmesine basın.

```markdown
---
baslik: "Okula Uyum Süreci"
ozet: "İlk haftalarda çocuğunuza nasıl destek olabilirsiniz?"
tarih: 2026-01-15
kapak: okula-uyum.jpg
---

Giriş paragrafı.

## Ara başlık

- Madde
- **Kalın** yazı
```

Yazı ana sayfaya, blog listesine ve site haritasına kendiliğinden eklenir. Site birkaç dakika içinde güncellenir. Bir alan eksikse site güncellenmez; nedeni **Actions** sekmesinde yazar.

İsteğe bağlı alanlar: `gorsel` (yazının içindeki büyük görsel, boşsa kapak kullanılır) ve `gorselAciklama`.

## Diğer değişiklikler

- Telefon, adres, e-posta, çalışma saatleri ve sosyal medya: `site.config.js`
- Sayfa metinleri: `views/`
- Görünüm: `public/css/tema.css`. Renkler ve yazı tipleri dosyanın en başındadır, bütün sayfalar bu dosyayı kullanır.
- Blog kapaklarının düzenlenebilir çizimleri: `cizimler/`

## Bilgisayarda çalıştırmak

```bash
npm install
npm run onizle
```

## İlk yayın

**Settings > Pages > Source** alanında **GitHub Actions** seçin. Kendi alan adınızı aynı sayfadaki **Custom domain** alanına yazın.
