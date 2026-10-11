# 10. Ulusal Speleoloji Sempozyumu: Web Sitesi

11–13 Aralık 2026 · Bildiri ve poster özeti son tarihi: 12 Kasım 2026

HTML, CSS ve vanilla JavaScript ile yazılmış, build aracı gerektirmeyen statik site.
Proje referansı ve kararlar için `PROJE-DEVIR.md` dosyasına bakın.

**Durum:** Aşama 2 tamamlandı (ana sayfanın hero sonrası kısa bölümleri ve alt bilgi). Alt sayfalar (`program.html`, `bildiri-gonderimi.html`, `kayit.html`, `ulasim-konaklama.html`) Aşama 3'te eklenecek.

Site çok sayfalıdır: ana sayfa yalnızca kısa tanıtım, önemli tarihler özeti ve yönlendirmeler içerir; ayrıntılar kendi sayfalarında yer alacaktır.

## Yerel olarak çalıştırma

En basit yol: `index.html` dosyasını tarayıcıda açın (çift tıklama). Her şey göreli yollarla çalışır.

Bir yerel sunucu tercih ederseniz (alt sayfalar eklendiğinde önerilir):

```bash
cd speleoloji-sempozyumu
python3 -m http.server 8000
# tarayıcıda: http://localhost:8000
```

Kurulum, paket yükleme veya derleme adımı yoktur.

## Dosya ve klasör rolleri

| Yol | Rol |
|---|---|
| `index.html` | Ana sayfa: üst navigasyon, hero, amaç ve kapsam (`#sempozyum`), bilimsel konu başlıkları (`#konular`), önemli tarihler (`#onemli-tarihler`), yönlendirmeler (`#ayrintilar`) ve alt bilgi (`#iletisim`). |
| `css/style.css` | Tek stil dosyası. En üstte tasarım değişkenleri (renk, yazı tipi, boşluk), altında bileşenler. Renk ve ölçü değişiklikleri önce `:root` bloğunda yapılır. |
| `js/main.js` | Küçük etkileşimler: mobil menü, henüz hazır olmayan bağlantıların yönetimi. İçerik verisi burada tutulmaz. |
| `images/` | Fotoğraflar. Yalnızca kaynağı ve kullanım izni bilinen görseller konur. |
| `assets/` | Fotoğraf dışı dosyalar. `assets/fonts/` yazı tipleri. İleride şablon dosyası, logo, ikon da buraya gelir. |
| `PROJE-DEVIR.md` | Gereksinimler, kararlar, içerik durumu, açık sorular, ilerleme günlüğü. |

## İçerik güncelleme kuralları

- **Kesinleşmiş** bilgiler ile **duyurulacak** bilgiler HTML içinde yorumlarla ayrılır (`<!-- KESİN -->`, `<!-- DUYURULACAK -->`). Bilgi kesinleşince yalnızca ilgili blok güncellenir.
- Tarihler (11–13 Aralık 2026, 12 Kasım 2026) her yerde aynı biçimde yazılır. Çelişen tarih varsa tahmin edilmez, sorulur.
- Kişi adı, saat, ücret, otel, bağlantı gibi bilgiler doğrulanmadan eklenmez.

### Duyurulacak alanları nasıl tamamlanır

- **Bilimsel konu başlıkları** (`#konular`): `index.html` içinde `.konular__durum` bloğunu silin, hemen altındaki yorumda hazır bekleyen `<ol class="konu-liste">` yapısını açıp başlıkları yazın. Stiller `css/style.css` içinde hazırdır.
- **İletişim** (`#iletisim`, sayfa sonu): E-posta ve telefon satırlarındaki "duyurulacak" metnini silip yorumdaki örneği kullanın (`mailto:` ve `tel:`). Bloktaki `data-durum="duyurulacak"` niteliğini kaldırın.
- **Sosyal medya:** Yalnızca gerçek hesap bağlantıları eklenir; yorumdaki `<ul class="sosyal">` örneği kullanılır.
- **Kabul bildirimi tarihi** (`.takvim__not`): Tarih kesinleşince satırı tarih öğesine dönüştürün.

## Henüz hazır olmayan bağlantılar

Menüdeki, hero'daki, yönlendirme bölümündeki ve alt bilgideki sayfa bağlantılarının hedefleri (`program.html`, `bildiri-gonderimi.html`, `kayit.html`, `ulasim-konaklama.html`) Aşama 3'te oluşturulacak. O zamana kadar bu bağlantılar tıklandığında "Bu bölüm yapım aşamasında." bildirimi gösterilir, 404 sayfasına gidilmez.

- `#bölüm` bağlantıları (`#sempozyum`, `#onemli-tarihler`, `#iletisim`): hedef bölümler artık sayfada olduğundan normal kaydırır. Alt sayfalar tek sayfaya `#bölüm` olarak taşınmaz; gerçek dosyalara bağlanır.
- Sayfa bağlantıları (`program.html` gibi): sayfa oluşturulunca `js/main.js` içindeki `YAPIM_ASAMASINDA` listesinden dosya adını silin.

**Bildiri ve Poster Gönderimi** düğmesi şu an site içindeki `bildiri-gonderimi.html` sayfasını hedefler. Gerçek gönderim yöntemi (e-posta ya da form) belli olunca bu sayfa oluşturulur. Hedef farklı olacaksa `index.html` içindeki `data-bildiri-link` işaretli dört bağlantının (menü, hero, yönlendirme bölümü, alt bilgi) `href` değerini güncelleyin. Gönderim yöntemi netleşmeden gerçek bir bağlantı veya form gösterilmez.

## Görsel kaynakları ve lisanslar

- **Hero fotoğrafı:** Miguel González, Pexels, Pexels Lisansı (ücretsiz kullanım). Fotoğraf sayfası: <https://www.pexels.com/@mikegles/>. Çekim yeri (mağara adı) kaynakta belirtilmediği için sitede yer adı yazılmaz. Orijinal dosya `images/` içinde üç boyutta (900, 1600, 2576 px) sunulur.
- **Yazı tipleri** (`assets/fonts/`): Inter ve Inter Display (SIL Open Font License 1.1), Caladea İtalik (Crosextra, açık lisans). Dosyalar Latin karakter kümesine alt kümelenmiş `.woff` olarak kullanılır; harici bir yazı tipi hizmetine bağlantı yoktur.

## Sonraki adımlar

1. Aşama 2 onayı (ana sayfa bölümleri).
2. Alt sayfalar: `bildiri-gonderimi.html`, `program.html`, `kayit.html`, `ulasim-konaklama.html`.
3. Bağlantı, mobil, erişilebilirlik ve tarih tutarlılığı kontrolü.
