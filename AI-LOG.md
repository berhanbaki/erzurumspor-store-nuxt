# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Bu günlük, dönem projesi boyunca yapay zeka araçlarının hangi aşamalarda nasıl yönlendirildiğini, üretilen çıktıların nasıl doğrulandığını ve elle yapılan müdahaleleri belgeler.

---

### Kayıt 1 — Hedef Site Analizi ve Mimari Planlama
- **Araç:** Gemini
- **İstem (Özet):** `erzurumsporfkstore.org` mağazasının kategori, marka, sayfa envanterini çıkarıp Nuxt 3 + Express + Firebase mimarisine uygun sayfa/bileşen planı oluştur.
- **Çıktı Değerlendirmesi:** 12 kategori, 27 sayfa, 4 layout ve Atomic Design hiyerarşisi netleştirildi.
- **Elle Müdahale / Doğrulama:** Telif kurallarına uymak adına gerçek marka/logo isimleri yerine özgün örnek marka adları ve yerel SVG ürün görselleri kullanılmasına karar verildi.

### Kayıt 2 — `AGENTS.md` ve Nuxt 3 Konfigürasyon İskeleti
- **Araç:** Gemini
- **İstem (Özet):** `nuxt.config.ts` içinde strict TypeScript, `pathPrefix: false` bileşen auto-import ve SSR/SSG/CSR `routeRules` yapılandırmasını oluştur.
- **Çıktı Değerlendirmesi:** `routeRules` ve `nitro.prerender.routes` tanımları oluşturuldu.
- **Elle Müdahale / Doğrulama:** `nuxt generate` sırasında yerel Express API kapalıysa hata vermemesi için `crawlLinks: false` ve `failOnError: false` ayarı eklendi.

### Kayıt 3 — Express Yerel JSON API ve 108 Ürünlük Veri Seti
- **Araç:** Gemini
- **İstem (Özet):** `json-server` kullanmadan 16 uçlu Express 4 sunucusu ve 12 kategori, 8 marka, 6 kampanya, 4 banner, 108 ürünlük tutarlı JSON dosyaları üret.
- **Çıktı Değerlendirmesi:** Filtreleme (`category`, `brand`, `size`, `minPrice`, `maxPrice`, `inStock`, `onSale`, `q`), sıralama (`price_asc`, `price_desc`, `newest`, `rating`, `popular`) ve sayfalama destekli API yazıldı.
- **Elle Müdahale / Doğrulama:** Türkçe karakter duyarlı arama için `toLocaleLowerCase('tr-TR')` kullanıldığı doğrulandı ve tutarlı `ApiResponse<T>` zarfı tüm uçlarda standartlaştırıldı.

### Kayıt 4 — Merkezi TypeScript Tip Tanımları (`types/index.ts`)
- **Araç:** Gemini
- **İstem (Özet):** API yanıtları, ürünler, sepet, sipariş, adres, yorum ve filtre parametreleri için `any` içermeyen strict TypeScript arayüzleri oluştur.
- **Çıktı Değerlendirmesi:** 20'den fazla tip ve arayüz tek merkezde toplandı.
- **Elle Müdahale / Doğrulama:** Tüm projede `: any` ve `as any` taraması yapılarak sıfır kullanım doğrulandı.

### Kayıt 5 — Erzurumspor Mavi-Beyaz Tasarım Sistemi (`assets/css/main.css`)
- **Araç:** Gemini
- **İstem (Özet):** Mavi (`#0057B8`), koyu lacivert (`#0A192F`) ve buz beyazı (`#F5F8FC`) renk değişkenleriyle mobil, tablet ve masaüstü kırılımlı CSS mimarisi yaz.
- **Çıktı Değerlendirmesi:** Harici CSS eklenti çakışmalarını önleyen hafif ve duyarlı CSS tasarım sistemi hazırlandı.
- **Elle Müdahale / Doğrulama:** 1024px (tablet) ve 768px (mobil) kırılımlarında ızgara kolonları (4→3→2) ve çekmece genişlikleri test edildi.

### Kayıt 6 — Atomic Design Atom Katmanı (16 Bileşen)
- **Araç:** Gemini
- **İstem (Özet):** Store veya API bağımlılığı olmayan 16 atom bileşeni (`AppButton`, `AppInput`, `AppBadge`, `AppIcon`, `AppPrice`, `AppRating`, `AppSkeleton` vb.) oluştur.
- **Çıktı Değerlendirmesi:** Inline SVG ikon sistemi sayesinde harici ikon paketi gerekmeden SSR uyumlu atomlar üretildi.
- **Elle Müdahale / Doğrulama:** Atom dosyalarının hiçbirinde `stores/` veya başka bileşen importu bulunmadığı otomatik tarama ile doğrulandı.

### Kayıt 7 — Atomic Design Molecule Katmanı (14 Bileşen)
- **Araç:** Gemini
- **İstem (Özet):** Yalnızca props/emit ile çalışan 14 molecule bileşeni (`SearchBar`, `ProductCard`, `CartItemRow`, `QuantitySelector`, `PaginationBar`, `StepIndicator` vb.) oluştur.
- **Çıktı Değerlendirmesi:** Molecule bileşenleri yalnızca atomları birleştirerek yüksek yeniden kullanılabilirlik sağladı.
- **Elle Müdahale / Doğrulama:** `ProductCard` içindeki favori/sepet aksiyonlarının store çağırmak yerine `emit` ile üst katmana iletildiği kontrol edildi.

### Kayıt 8 — Pinia Store'ları ve Firebase İstemci Eklentisi
- **Araç:** Gemini
- **İstem (Özet):** `firebase.client.ts` eklentisi, `firestore.rules` ve 5 Pinia store (`auth`, `cart`, `favorites`, `catalog`, `ui`) geliştir.
- **Çıktı Değerlendirmesi:** Firebase Authentication ve 6 Firestore koleksiyonu (`users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`) entegre edildi.
- **Elle Müdahale / Doğrulama:** `.env` anahtarları henüz girilmediğinde uygulamanın çökmemesi için güvenli yerel demo fallback katmanı eklendi.

### Kayıt 9 — Composable'lar ve İstemci Form Doğrulama Motoru
- **Araç:** Gemini
- **İstem (Özet):** `useAuth`, `useCart`, `useProducts`, `useDebounce`, `useFormValidation`, `useToast`, `useOrders` composable'larını yaz.
- **Çıktı Değerlendirmesi:** Giriş, kayıt, adres, ödeme ve iletişim formlarında yeniden kullanılabilir doğrulama kuralları oluşturuldu.
- **Elle Müdahale / Doğrulama:** Kart numarası (16 hane), AA/YY son kullanma tarihi ve Türkiye telefon formatı düzenli ifadeleri test edildi.

### Kayıt 10 — Organism Katmanı, Modallar ve Çekmeceler (12 Bileşen)
- **Araç:** Gemini
- **İstem (Özet):** `SiteHeader`, `SiteFooter`, `HeroCarousel`, `ProductGrid`, `FilterSidebar`, `MiniCartDrawer`, `MobileMenuDrawer`, `AuthModal`, `QuickViewModal`, `AddressFormModal`, `CheckoutSummary`, `ToastContainer` bileşenlerini yaz.
- **Çıktı Değerlendirmesi:** Tüm modal ve çekmeceler `<Teleport to="body">` ile erişilebilir şekilde tasarlandı.
- **Elle Müdahale / Doğrulama:** `SiteHeader` içindeki dinamik sepet ve favori sayaçları SSR hidrasyon hatası üretmemesi için `<ClientOnly>` içine alındı.

### Kayıt 11 — SSR Alışveriş Sayfaları ve SEO Etiketleri
- **Araç:** Gemini
- **İstem (Özet):** Ana sayfa, kategori listeleme, ürün detay, arama, markalar ve kampanyalar sayfalarını `useAsyncData` ve `useSeoMeta` ile oluştur.
- **Çıktı Değerlendirmesi:** Tüm herkese açık sayfalarda dinamik başlık, açıklama ve Open Graph etiketleri eklendi.
- **Elle Müdahale / Doğrulama:** Geçersiz kategori/ürün slug'larında `createError({ statusCode: 404 })` ile doğru hata yönlendirmesi sağlandı.

### Kayıt 12 — Çok Adımlı Ödeme Akışı ve Route Middleware Korumaları
- **Araç:** Gemini
- **İstem (Özet):** `auth`, `guest` ve `cart-not-empty` middleware'leri ile 3 adımlı (Adres → Kargo → Ödeme) checkout akışı ve sipariş onay sayfası oluştur.
- **Çıktı Değerlendirmesi:** Sepet boşken `/odeme` erişimi engellendi; girişsiz kullanıcılar `redirect` parametresiyle `/giris` sayfasına yönlendirildi.
- **Elle Müdahale / Doğrulama:** Ödeme simülasyonunda tam kart numarasının veritabanına yazılmayıp yalnızca son 4 hanesinin (`maskCardNumber`) saklandığı doğrulandı.

### Kayıt 13 — Hesap İç İçe Rotaları ve SSG Bilgilendirme Sayfaları
- **Araç:** Gemini
- **İstem (Özet):** `pages/hesabim.vue` + alt sayfaları ve 6 adet statik SSG bilgilendirme sayfası oluştur.
- **Çıktı Değerlendirmesi:** `account` layout ile yan menülü hesap alanı ve akordeon SSS, doğrulamalı iletişim formu hazırlandı.
- **Elle Müdahale / Doğrulama:** SSG sayfalarının API'ye bağımlı olmadan statik HTML olarak üretilebildiği doğrulandı.

### Kayıt 14 — Vitest Birim Testleri ve Otomatik Mimari Denetim
- **Araç:** Gemini
- **İstem (Özet):** `utils/formatters.ts` ve `composables/useFormValidation.ts` için Vitest birim testleri yaz ve tüm gereksinimleri otomatik denetle.
- **Çıktı Değerlendirmesi:** Fiyat formatlama, kart maskeleme ve form doğrulayıcıları için otomatik testler eklendi.
- **Elle Müdahale / Doğrulama:** Tüm atom/molecule/organism sayıları, bağımlılık yönü ve `any` yasağı denetim betiğiyle doğrulandı.
