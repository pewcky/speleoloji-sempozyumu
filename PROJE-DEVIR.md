# Proje Devir Belgesi: 10. Ulusal Speleoloji Sempozyumu Web Sitesi

> Bu belge projenin ana referansıdır. Yeni bir oturuma başlarken önce bunu oku. Orijinal brief'teki gereksinimler, tasarım kararları ve içerik kapsamı değiştirilmeden korunur. Aşağıdaki "Önerilen" işaretli maddeler brief'te yoktur ve onay bekler.

Son güncelleme: 11 Ekim 2026 · Mevcut aşama: **Aşama 2 tamamlandı (ana sayfanın hero sonrası kısa bölümleri ve alt bilgi), kullanıcı onayı bekliyor.** Aşama 1 onaylandı. Sonraki: Aşama 3 (alt sayfalar), yalnızca kullanıcı açıkça isterse başlanır.

---

## 1. Proje özeti

- **Etkinlik:** 10. Ulusal Speleoloji Sempozyumu, 11–13 Aralık 2026
- **Bildiri ve poster özeti son tarihi:** 12 Kasım 2026
- **Sempozyumun amacı:** Mağaracıların bir araya gelip emeklerini ve bulduklarını paylaşabileceği bilimsel bir ortam oluşturmak.
- **Sitenin amacı:** Sempozyum hakkında güvenilir bilgi vermek, bildiri ve poster gönderimini yönlendirmek, katılımı kolaylaştırmak.
- **Kullanıcılar:** Araştırmacılar, akademisyenler, öğrenciler, mağaracılar, fotoğrafçılar.
- **Ana eylemler:** Bildiri özeti gönderme sürecini öğrenmek, programı incelemek, önemli tarihleri öğrenmek, kayıt bilgilerine ulaşmak, ulaşım/konaklama/iletişim bilgisini bulmak, kapsamı keşfetmek.
- **Kalite çıtası:** Gerçek katılımcılar kullanacak ve profesyonel portfolyoda sergilenecek. Estetik beklenti yüksek ("hazır AI şablonuna benzemeyen, bilimsel ama karakterli").
- **Güven ilkesi:** Kesinleşmemiş bilgi uydurulmaz, tarihler doğru olur, tüm yönlendirmeler çalışır.

## 2. Teknik kurallar

- Yalnızca HTML, CSS, vanilla JavaScript. Gereksiz bağımlılık ve build aracı yok.
- Semantik HTML, mobil uyumlu, erişilebilir.
- Her aşamada mevcut kod korunur; dosyalar gereksiz yere baştan yazılmaz.
- Bir aşamada yalnızca o aşamanın kapsamı uygulanır; istenmeyen özellik erkenden eklenmez.
- Hiçbir form, dosya yükleme veya kayıt işlevi gerçekmiş gibi gösterilmez.

## 3. Dosya yapısı

Brief'teki yapı aynen korunur:

```
speleoloji-sempozyumu/
├── index.html          Ana sayfa (nav, hero, kısa tanıtım bölümleri, footer)
├── css/style.css       Tek stil dosyası: önce tasarım değişkenleri (renk, tipografi, boşluk), sonra bileşenler
├── js/main.js          Küçük etkileşimler (mobil menü, kaydırma, vb.); içerik verisi burada tutulmaz
├── images/             Fotoğraflar (yalnızca kaynağı ve kullanım izni belli olanlar)
├── assets/             Fotoğraf dışı dosyalar: fontlar, ikonlar, indirilebilir şablon, logolar
└── README.md           Yerel çalıştırma, yapı, içerik güncelleme rehberi
```

**Kesin karar (kullanıcı, Aşama 2 öncesi): çok sayfalı site.** Tek sayfalık, aşağı uzayan yapı istenmiyor. Ana sayfa yalnızca hero, kısa tanıtım, önemli tarihler özeti ve yönlendirmeler içerir; ayrıntılar ayrı HTML sayfalarında yer alır. Alt sayfa bağlantıları hiçbir zaman `#bölüm` bağlantısına dönüştürülmez. Kurullar ve konuşmacılar `program.html` içinde yer alır (aşağıdaki tablo bu karara göre okunmalı).

**Onaylandı (Aşama 1'de):** Brief hem "tek sayfalı temel" hem "alt sayfalar" der. Çelişkiyi şöyle çözmeyi öneriyorum: `index.html` ana sayfa kalır (hero + her konu için kısa tanıtım ve yönlendirme); ayrıntı gerektiren konular için kök dizinde az sayıda alt sayfa eklenir:

| Sayfa | Kapsadığı brief maddeleri |
|---|---|
| `bildiri-gonderimi.html` | 8 (özet kuralları, şablon alanı, yöntem, tarihler), 16 (poster yarışması) |
| `program.html` | 4, 5, 10, 15 (program, davetli konuşmacılar, atölyeler, fotoğraf yarışması bilgisi) + kurullar |
| `kayit.html` | 9 |
| `ulasim-konaklama.html` | 11, 12 |

Hakkında (kısa), bilimsel konu başlıkları, önemli tarihler özeti, iletişim ve sosyal medya ana sayfada kısa bölüm olarak kalır. Kurullar `program.html` içinde yer alır. Bu yapı onaylanmazsa her şey `index.html` içinde bölüm olarak da tutulabilir.

**İçerik ayrımı kuralı:** Kod içinde kesinleşmiş içerik ile geçici/duyurulacak içerik net ayrılır (ör. HTML yorumları `<!-- KESİN -->` / `<!-- DUYURULACAK -->` ve `data-durum="duyurulacak"` niteliği). Böylece bilgi geldikçe yalnızca ilgili blok güncellenir.

## 4. Geliştirme sırası

| Aşama | Kapsam | Durum |
|---|---|---|
| 0 | Plan ve devir belgesi | Tamamlandı |
| 1 | Proje iskeleti, README, CSS tasarım değişkenleri, **üst navigasyon + hero** (fotoğraf yerleşimi, tipografi, CTA yapısı). Onay noktası. | Tamamlandı, onaylandı |
| 2 | Ana sayfanın hero sonrası kısa bölümleri: amaç ve kapsam, bilimsel konu başlıkları (düzenlenebilir yapı), önemli tarihler özeti, program / bildiri ve poster gönderimi / kayıt yönlendirmeleri, alt bilgi (iletişim ve sosyal medya alanı). Kurullar, konuşmacılar ve etkinlik ayrıntıları ana sayfaya konmaz. | Tamamlandı, onay bekliyor |
| 3 | Alt sayfalar (yukarıdaki tablo), kesinleşmemiş bilgi alanlarının tasarımı | Bekliyor |
| 4 | Kontrol: bağlantılar, tarih tutarlılığı, mobil görünüm, erişilebilirlik (kontrast, klavye, alt metin), performans, yayına alma notları | Bekliyor |

Aşama 1 sonunda hero görsel dili onaylanır, sonraki aşamalar aynı tasarım sistemini kullanır.

## 5. Tasarım kararları (brief'ten, değişmez)

**Konsept:** "Derinliğin Katmanları". Bilimsel, editoryal, özgün; soğuk/kurumsal değil, karakterli ama süssüz.

**Hero:**
- Gerçek mağara fotoğrafı ana görsel unsur; ölçek, kaya dokusu, karanlık ve derinlik hissettirmeli.
- Fotoğraf tipografiyle bütünleşir, düz dekoratif arka plan olmaz. Okunabilirlik gerekirse kontrollü koyulaştırma katmanıyla; dokuyu öldüren ağır efekt yok.
- Hiyerarşi: Ege Üniversitesi → 11–13 Aralık 2026 → 10. Ulusal Speleoloji Sempozyumu → kısa tanıtım → iki CTA.

**Hero metinleri (aynen kullanılacak; yeniden yazma, genişletme, slogan ekleme yok):**
- Konsept başlığı: `Derinliğin Katmanları`
- Etkinlik adı: `10. Ulusal Speleoloji Sempozyumu`
- Tanıtım: `Mağaraların keşfi, araştırılması ve korunması üzerine bilimsel bilgi ve saha deneyiminin buluştuğu bir sempozyum.`
- Birincil CTA: `Bildiri ve Poster Gönderimi` (gerçek hedef belli değil, bkz. §8; sahte bağlantı yok, hedef sonradan eklenebilir yapıda)
- İkincil CTA: `Sempozyumu Keşfet` (amaç ve kapsam bölümüne kaydırır; bölüm yoksa sonradan tamamlanabilir şekilde hazırlanır)

**Renkler:**

| Ad | Hex | Kullanım |
|---|---|---|
| Koyu antrasit | `#171916` | Koyu yüzeyler, menü, fotoğraf üstü koyu alanlar |
| Kireç taşı | `#E8E1D4` | Açık arka planlar, ana metin |
| Mineral bej | `#B7AA96` | İkincil metin, yardımcı yüzeyler |
| Oksit bakırı | `#B86F48` | Küçük vurgular: tarihler, ayırıcı çizgiler, önemli etkileşimler. **Her yere yayılmaz.** |

Bakır tonunun arka planı (ekspedisyonda ekipman işaretleyen turuncu oje) yalnızca ince bir anlam katmanıdır; literal süsleme yapılmaz.

**Tipografi/kompozisyon:** Güçlü, editoryal, çağdaş; büyük başlıklar, belirgin ölçek farkı, bol boşluk; tamamen simetrik şablon düzeni yok, gerektiğinde asimetri; metinler kısa, her alanın amacı açık.

**Speleolojiye özgü doğruluk:**
- Rastgele topoğrafik kontur çizgileri mağara haritası gibi kullanılmaz.
- Gerçek plan/kesit/profil ancak kaynağı, hangi mağaraya ait olduğu ve kullanım izni doğrulanmışsa ve teknik olarak doğru kullanılır.
- Referans yoksa sahte harita üretilmez; tipografi, fotoğraf, boşluk ve "harita olduğu iddia edilmeyen" soyut ayrıntılar kullanılır.
- Ekipman/ölçüm notu/keşif süreci öğeleri klişe değil, anlamlı ayrıntı olarak ele alınır.

**Kaçınılacaklar:** Hazır etkinlik şablonu görünümü; aşırı yuvarlak kartlar ve tekrarlayan kutu düzeni; gereksiz gradyan/parlak efekt/yoğun animasyon; her yerde turuncu; kaynağı doğrulanmamış fotoğraf/harita; doğrulanmamış program/konuşmacı/tarih/başvuru bilgisi; mobil kullanılabilirliği ve erişilebilirliği bozan tercihler.

## 6. İçerik durumu

### Kesinleşmiş (yayımlanabilir)
- Etkinlik tarihi: 11–13 Aralık 2026
- Bildiri ve poster özeti son tarihi: 12 Kasım 2026
- 11 Aralık: Mağara gezisi
- 12–13 Aralık: Sempozyum
- 12 Aralık: Atölye ve tartışma oturumları
- Mağara fotoğraf yarışması sonuçları sempozyum sırasında açıklanacak (yeni başvuru çağrısı değildir; poster yarışmasından ayrı ele alınır)
- Hero metinleri (§5)

### Kesinleşmemiş: yer tutucu + "Duyurulacak / Bilgiler kesinleştiğinde burada paylaşılacaktır"
Davetli konuşmacılar · Bilim Kurulu ve Düzenleme Kurulu üyeleri · kayıt yöntemi, ücretler, erken kayıt dönemi ve tarihleri · kesin program saatleri ve oturum başlıkları · kabul bildirim tarihleri · bildiri gönderim formu/altyapısı · ulaşım rehberi · konaklama önerileri · mevcut yönergedeki poster yarışması bilgileri · şablon dosyası.

Bu alanlar için kişi adı, başlık, saat, ücret, otel, mesafe, rota, bağlantı **uydurulmaz**.

## 7. Bildiri ve poster gönderimi, kayıt ve iletişim kuralları

- Gönderim sayfası ve formun ileride yerleşeceği alan hazırlanır; şablon indirme alanı tasarlanır ama dosya yoksa indirme varmış gibi gösterilmez.
- Gönderim e-posta ile yürütülecekse bu açıkça yazılır (şu an doğrulanmadı, bkz. §8).
- Gerçek sistem bağlandığında tasarım baştan yapılmak zorunda kalmamalı: CTA hedefi tek bir yerde (ör. bir `data-` niteliği veya tek bir sabit) tanımlanır.
- Telefon numaraları `tel:`, e-postalar `mailto:` ile tıklanabilir olur (veriler gelince).
- Sosyal medya: yalnızca gerçek hesap bağlantıları eklenir; sahte bağlantı yok.
- Tarihler ana sayfa, program, bildiri ve poster gönderimi ve önemli tarihler bölümlerinde tutarlı olmalı; çelişen tarih sessizce birleştirilmez.

## 8. Doğrulanması gereken noktalar ve eksikler

**Sorulması gerekenler (kullanıcıdan alınacak):**
1. **Mevcut yönerge/belgeler:** Brief "mevcut yönerge"ye ve "şablon"a atıf yapıyor (özet kuralları, poster yarışması bilgileri) ancak bu belgeler paylaşılmadı. Özet hazırlama kuralları ve poster yarışması içeriği bunlar gelmeden yazılamaz.
2. **Bildiri gönderim yöntemi:** E-posta mı, harici form mu, başka sistem mi? Hedef adres/bağlantı nedir? (Birincil CTA'nın hedefi bununla belirlenir.)
3. **Hero fotoğrafı:** Gerçek bir mağara fotoğrafı paylaşılmadı. Fotoğrafçı/kaynak ve kullanım izni gerekli. Gelene kadar iskelette yer tutucu kullanılacak; lisansı belirsiz görsel kullanılmayacak.
4. **"Ege Üniversitesi" rolü:** Hero'da yer alıyor ama brief ev sahibi mi, düzenleyen mi, mekân mı belirtmiyor. Etkinlik mekânı/adresi de brief'te yok; bu nedenle mekân bilgisi yazılmayacak.
5. **İletişim verileri:** Organizasyon e-postaları, kişileri, telefonlar ve sosyal medya hesapları (özellikle Instagram) brief'te "mevcut" deniyor ama verilmedi.
6. **Bilimsel konu başlıkları listesi:** Brief bölümü istiyor ama başlıkları vermiyor. Başlıklar uydurulmayacak.
7. **Dil:** Site yalnızca Türkçe mi, İngilizce bölüm gerekli mi? Brief belirtmiyor (şimdilik yalnızca Türkçe varsayılıyor).
8. **Yayın ortamı:** Alan adı ve barındırma belli değil; README'de genel yayın notu verilecek, sunucuya özgü ayar yapılmayacak.
9. **Logo/kurumsal görsel:** Sempozyum veya üniversite logosu var mı, kullanılabilir mi?

**Çelişki ve riskler:**
- **Tek sayfa vs alt sayfalar:** Bkz. §3, onay bekliyor.
- **Zaman baskısı:** Bugün 11 Ekim 2026; özet son tarihine (12 Kasım) yaklaşık 32 gün var ve gönderim sistemi henüz yok. Bildiri ve Poster Gönderimi alanı ve gerçek hedef öncelikli olmalı. Bu, brief'in kapsamını değiştirmez; yalnızca sıralama notudur.
- **Benzer tarihler:** 12 Kasım (özet son tarihi) ve 12 Aralık (sempozyum/atölye günü) karıştırılmaya açık. Yazım hatası olmadığının teyidi iyi olur. Brief'te iki yerde de aynı yazıldığı için doğru kabul edilmiştir.
- **Font:** "Bağımlılık yok" kuralı ile Google Fonts gibi harici bir hizmet çelişebilir (gizlilik, çevrimdışı çalışma). Önerilen: açık lisanslı (ör. OFL) fontları `assets/` içine kendi sunucudan yüklemek ya da sistem fontlarıyla başlamak. Onay bekliyor.
- **Kontrast (yaklaşık hesap, uygulamada doğrulanacak):** Bakır `#B86F48` koyu antrasit üzerinde okunabilir düzeyde (≈4,5:1), fakat kireç taşı `#E8E1D4` üzerinde küçük metin için yetersiz (≈3:1). Bakırı açık zeminde yalnızca büyük metin, çizgi ve grafik için kullan.
- **Kabul bildirimleri tarihi** "Önemli tarihler" için brief'te sayılıyor ama tarih verilmemiş; yer tutucu kalacak.
- **Fotoğraf ve poster yarışmaları:** İki yarışma ayrı bölümlerde tutulacak; fotoğraf yarışması için başvuru çağrısı yazılmayacak.

## 9. Aşama 1 için başlangıç noktası (bir sonraki oturum)

1. Yukarıdaki açık soruların (özellikle 1–3) yanıtlarını al; yanıt yoksa yer tutucuyla ilerle.
2. Mevcut çalışma ortamını incele, klasör iskeletini kur, README'yi yaz (yerel çalıştırma: tarayıcıda `index.html` açma veya `python3 -m http.server`).
3. `css/style.css` içinde yalnızca renk, tipografi, boşluk değişkenlerini ve nav + hero bileşenlerini yaz.
4. `index.html`'de semantik iskelet + yalnızca nav ve hero; hero'daki ikincil CTA `#sempozyum` gibi bir bağlantı noktasına, birincil CTA ise henüz hedefi olmayan, kullanıcıyı yanıltmayan bir yapıya (ör. "yakında" durumu veya tek noktadan tanımlanan hedef) bağlanır.
5. `js/main.js`: yalnızca mobil menü davranışı.
6. Hero'yu mobil ve masaüstünde kontrol edip onaya sun; sonra Aşama 2'ye geç.

## 10. İlerleme günlüğü

- 11.10.2026: Brief ana referans olarak kabul edildi. Dosya yapısı, geliştirme sırası ve bu devir belgesi hazırlandı. Kod yazılmadı.
- 11.10.2026 (Aşama 1): Kullanıcı kararları: hero fotoğrafı kullanıcı tarafından sağlandı; Bildiri ve Poster Gönderimi hedefi henüz belli değil; site yapısı = ana sayfa + 4 alt sayfa; fontlar kendi sunucudan. Yapılanlar: klasör iskeleti, README, `css/style.css` (tasarım değişkenleri, nav, hero), `index.html` (yalnızca nav + hero), `js/main.js` (mobil menü, kaydırınca üst çubuk, hazır olmayan bağlantılar için "yapım aşamasında" bildirimi). Masaüstü, dizüstü, tablet, mobil ve 1920 px genişlikte render edilip kontrol edildi; yatay taşma ve JS hatası yok.
- 11.10.2026 (Aşama 2): Kullanıcı mimariyi çok sayfalı olarak kesinleştirdi. Ana sayfaya hero sonrası kısa bölümler ve alt bilgi eklendi (`index.html`, `css/style.css`); `js/main.js` değişmedi; README ve bu belge güncellendi. Kontroller bölüm 12'de.

## 11. Aşama 1 ile alınan kararlar ve notlar

- **Hero fotoğrafı:** Miguel González (Pexels, Pexels Lisansı, ücretsiz kullanım). Çekim yeri/mağara adı kaynakta yok, sitede yer adı yazılmaz. Kredi satırı hero'da, fotoğrafçı sayfasına bağlantılı. `images/` içinde 900/1600/2576 px webp + 1600 px jpg yedek.
- **Fontlar:** npm kayıt defterine bu ortamdan erişilemediği için indirme yapılamadı; sistemde kurulu açık lisanslı fontlar kullanıldı: Inter / Inter Display (SIL OFL) ve Caladea İtalik (Crosextra). Latin + Türkçe karakterlere alt kümelenip `assets/fonts/` içine `.woff` olarak konuldu. İstenirse daha karakterli bir editoryal serif (ör. Fraunces, Newsreader) `assets/fonts/` içine eklenip `style.css` başındaki `@font-face` ve `--font-vurgu` değiştirilerek geçilebilir. Not: GFS Baskerville Türkçe karakterleri içermediği için kullanılmadı.
- **Hero hiyerarşisi:** Ege Üniversitesi → "Derinliğin Katmanları" (italik serif) → h1 "10. Ulusal Speleoloji Sempozyumu" → tarih (bakır) → tanıtım → CTA'lar. Bakır yalnızca tarih ve çizgisi, ölçek işareti ve etkileşim durumlarında.
- **Bildiri ve Poster Gönderimi CTA:** `bildiri-gonderimi.html` hedefli; sayfa henüz yok, tıklanınca "Bu bölüm yapım aşamasında." bildirimi çıkar. Hedefi `index.html` içindeki iki `data-bildiri-link` bağlantısından değiştirmek yeterli.
- **Hazır olmayan bağlantılar:** `#bölüm` bağlantıları, hedef bölüm eklenince otomatik çalışır. Sayfa bağlantıları için `js/main.js` içindeki `YAPIM_ASAMASINDA` listesinden dosya adı silinir.
- **Ölçek işareti (sol kenar, masaüstü):** Birimsiz, sayısız, yalnızca ritim; harita veya ölçüm verisi iddiası yok.
- **Dil:** Yalnızca Türkçe varsayıldı (hâlâ doğrulanmadı).
- **Açık sorular (hâlâ cevap bekleyen):** mevcut yönerge ve şablon, bildiri gönderim yöntemi, Ege Üniversitesi'nin rolü ve mekân, iletişim ve sosyal medya verileri, bilimsel konu başlıkları, logo, alan adı/barındırma.

## 12. Aşama 2: yapılanlar ve kararlar

(Başlangıç notu, tamamlandı) 
Ana sayfanın kalan bölümleri, mevcut kod korunarak eklenir: `#sempozyum` (hakkında + amaç), bilimsel konu başlıkları, `#onemli-tarihler`, program özeti, davetli konuşmacılar ve kurullar (yer tutucu), `#iletisim`, sosyal medya alanı, footer. Hero'nun tasarım dili (tipografi, boşluk, renk kullanımı, köşeleri keskin düğmeler, ince çizgiler) bölümlere aynen uygulanır; birbirinin tekrarı kart düzeninden kaçınılır. Bu aşamada tarih ve içerik uydurulmaz, kesinleşmeyenler "Duyurulacak" olarak işaretlenir.

**Aşama 2 ile alınan kararlar ve notlar (11.10.2026):**

- **Hero korundu.** Kullanıcı hero'yu beğendi ve manuel font düzenlemesi yaptı; hero HTML'i ve hero CSS kuralları değiştirilmedi (dört genişlikte önce/sonra ekran görüntüsü piksel düzeyinde aynı). Not: Mevcut `index.html` hero'sunda "Derinliğin Katmanları" (`.hero__kavram`) satırı yok; CSS'te stili duruyor. Kullanıcı kararı olarak dokunulmadı.
- **Ana sayfa yapısı (sırayla):** `#sempozyum` (açık bant: amaç, "Kimler için", "Neler bulacaksınız") → `#konular` (aynı açık bandın devamı) → `#onemli-tarihler` (koyu bant) → `#ayrintilar` (açık bant: program, bildiri ve poster gönderimi, katılım ve kayıt satırları) → `#iletisim` (koyu alt bilgi). Açık/koyu bantlar "Derinliğin Katmanları" konseptinin katman ritmini verir.
- **Yönlendirmeler:** Üç yönlendirme ayrı bantlar yerine tek bir bölümde üç satır olarak sunuldu (ana sayfa uzamasın). Her satır kendi alt sayfasına gerçek dosya adıyla bağlıdır; hazır olmayan sayfalar `js/main.js` içindeki `YAPIM_ASAMASINDA` listesi sayesinde "yapım aşamasında" bildirimi gösterir. Sahte form/gönderim yoktur.
- **Bilimsel konu başlıkları:** Başlık uydurulmadı. "Duyurulacak" durumu gösterilir; hazır `konu-liste` yapısı HTML yorumunda ve CSS'te bekler (README'de nasıl açılacağı yazılı).
- **Önemli tarihler:** 12 Kasım 2026 (bildiri ve poster özeti son gönderim tarihi, Perşembe), 11 Aralık 2026 (mağara gezisi, Cuma), 12–13 Aralık 2026 (sempozyum, Cumartesi–Pazar). Gün adları takvimden hesaplandı. Kabul bildirimi tarihi "duyurulacak". Bakır yalnızca tarih çizgisi üzerindeki kısa işaretlerde, açık zeminde yalnızca çizgi olarak kullanıldı.
- **"Neler bulacaksınız" listesi** yalnızca kesinleşmiş bilgilerden oluşur (bildiri ve poster sunumları, 11 Aralık mağara gezisi, 12 Aralık atölye ve tartışma oturumları, fotoğraf yarışması sonuçlarının sempozyum sırasında açıklanması). Konuşmacı, kurul, saat, ücret yok.
- **Alt bilgi:** E-posta, telefon ve sosyal medya "duyurulacak" olarak işaretli; doldurma örnekleri yorum olarak yerinde. "Ege Üniversitesi"nin rolü belirsiz olduğundan alt bilgide kurum ifadesi kullanılmadı.
- **JavaScript:** Değiştirilmedi. `#sempozyum`, `#onemli-tarihler`, `#iletisim` hedefleri artık sayfada olduğu için bu bağlantılar otomatik olarak normal kaydırır.
- **Kontroller:** 390, 820, 1440, 1920 px genişlikte yatay taşma yok; konsol hatası yok; hero CTA'sı ve menü bağlantıları (mobil menü dahil) doğru bölüme kaydırıyor; hazır olmayan sayfa bağlantıları bildirim gösteriyor ve 404'e gitmiyor.
- **Bildiri son tarihi ifadesi:** Kullanıcı mesajında "bildiri son gönderim tarihi", belgelerde "bildiri ve poster özeti son tarihi" geçiyor; sitede "Bildiri ve poster özeti son gönderim tarihi" yazıldı.

## 13. Aşama 3 için başlangıç noktası

Yalnızca kullanıcı açıkça isterse: `bildiri-gonderimi.html`, `program.html`, `kayit.html`, `ulasim-konaklama.html`. Her sayfa aynı üst navigasyonu, `css/style.css` tasarım sistemini (açık/koyu bantlar, `.bolum`, `.bilgi`, `.durum`, `.duyurulacak`) ve `js/main.js`'i kullanır; sayfa oluşunca dosya adı `YAPIM_ASAMASINDA` listesinden silinir ve menüde `aria-current="page"` işaretlenir. Önce şu bilgiler gerekir: gönderim yöntemi, mevcut yönerge ve şablon, iletişim ve sosyal medya verileri, bilimsel konu başlıkları.
