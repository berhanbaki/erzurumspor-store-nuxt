# Web Programlama Dönem Projesi — Kısa Değerlendirme Raporu

**Proje Adı:** Dadaş Store (`erzurumsporfkstore.org` Ön Yüz Klonu)  
**Teknoloji Yığını:** Nuxt 3, Vue 3 (`<script setup lang="ts">`), TypeScript (Strict), Pinia, Express 4 + JSON, Firebase (Auth & Firestore), Atomic Design

---

## 1. Mimari Yaklaşım ve Uygulama Özeti
Bu projede Erzurumspor FK Store (`erzurumsporfkstore.org`) e-ticaret sitesinin tüm kullanıcı akışları modern bir Vue/Nuxt 3 mimarisiyle yeniden inşa edilmiştir. Proje; **16 atom, 14 molecule, 12 organism, 4 layout ve 27 sayfa** içerecek şekilde Atomic Design prensipleriyle katmanlandırılmıştır.

Veri katmanı iki ayrı sorumluluğa bölünmüştür:
- **Herkese Açık Katalog Verisi:** Sıfırdan yazılmış Express 4 sunucusu (`server-api/index.mjs`) üzerinden sunulan 108 ürün, 12 kategori, 8 marka, 6 kampanya ve 4 banner verisi (16 REST ucu).
- **Kullanıcıya Özel Veri:** Firebase Authentication ve 6 Cloud Firestore koleksiyonu (`users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`) ile kullanıcı oturumu, sepet, adres defteri, sipariş geçmişi ve yorumlar yönetilmiştir.

Render stratejisi `nuxt.config.ts` içindeki `routeRules` ile bilinçli şekilde ayrılmıştır: Katalog ve ürün sayfaları SEO için **SSR (7 sayfa)**, kurumsal bilgilendirme sayfaları hız için **SSG / prerender (6 sayfa)**, kullanıcıya özel sepet/ödeme/hesap alanları ise **CSR (`ssr: false`, 13 sayfa)** olarak yapılandırılmıştır.

## 2. Karşılaşılan Teknik Zorluklar ve Çözümler
1. **SSR Hidrasyon Uyuşmazlıkları:** Sepet ve favori sayaçları tarayıcıdaki `localStorage`/Firestore verisine bağlı olduğu için sunucu ile istemci HTML'i arasında uyuşmazlık riski doğmuştur. Bu sorun `SiteHeader` içindeki dinamik rozetlerin `<ClientOnly>` ile sarmalanması ve depo okumalarının `onMounted` yaşam döngüsüne alınmasıyla tamamen çözülmüştür.
2. **Atomic Design Bağımlılık Disiplini:** Özellikle `ProductCard` ve `SearchBar` gibi bileşenlerde Pinia store'una doğrudan erişme eğilimi oluşmuştur. Tüm molecule bileşenleri yalnızca `props` ve `emit` ile çalışacak şekilde yeniden düzenlenerek yukarı yönlü bağımlılık kuralı (Atom → Molecule → Organism → Page) korunmuştur.
3. **Firebase Yapılandırması Olmadan Temiz Kurulum Garantisi:** Projenin farklı bir bilgisayarda `.env` anahtarları henüz eklenmeden `npm install` sonrası çökmeden test edilebilmesi için `plugins/firebase.client.ts` eklentisinde akıllı ortam kontrolü yapılmış; geçerli anahtar varsa canlı Firebase, yoksa yerel demo adaptörü devreye alınmıştır.
4. **Telif ve Görsel Tutarlılık:** Hedef sitenin telifli görsellerini kopyalamamak ve kırık dış bağlantı riskini ortadan kaldırmak için kategori ve renk temasına uygun 17 adet yerel SVG ürün ve banner görseli üretilmiştir.

## 3. Yapay Zekanın Katkısı ve Yetersiz Kaldığı Noktalar
**Katkı Sağladığı Alanlar:**
- 108 ürünlük tutarlı JSON veri setinin, 16 atom ve 14 molecule bileşeninin ve merkezi TypeScript tiplerinin hızlıca iskeletlendirilmesinde yüksek verim sağlamıştır.
- Express tarafında çoklu filtreleme + sıralama + sayfalama mantığı ile `useFormValidation` doğrulama kurallarının yazım süresini ciddi ölçüde kısaltmıştır.

**Yetersiz Kaldığı ve Müdahale Gerektiren Noktalar:**
- **Mimari Sınır İhlalleri:** Ajan ilk denemelerde molecule bileşenlerinin içine doğrudan `useCartStore()` import etme eğilimi göstermiştir; bu durum `AGENTS.md` kurallarıyla kısıtlanıp elle denetlenmiştir.
- **Nuxt 3 Auto-Import & Prerender İncelikleri:** Alt klasörlerdeki bileşen önekleri (`pathPrefix: false`) ve `nuxt generate` sırasında dinamik SSR rotalarının taranmaması (`crawlLinks: false`) gibi üretim detayları manuel kontrol gerektirmiştir.
- **Türkçe Arama ve Yerelleştirme:** Büyük/küçük harf dönüşümünde standart `toLowerCase()` yerine Türkçe `İ/ı` karakterlerini doğru işleyen `toLocaleLowerCase('tr-TR')` kullanımına elle geçiş yapılmıştır.

## 4. Sonuç
Proje, gereksinim belgesindeki tüm asgari sayısal ve mimari hedefleri (15+ sayfa, 4 layout, 15+ atom, 12+ molecule, 8+ organism, 5 store, 6+ composable, 3 middleware, 12+ Express ucu, 4+ Firestore koleksiyonu, strict TypeScript ve Vitest birim testleri) eksiksiz biçimde karşılamıştır.
