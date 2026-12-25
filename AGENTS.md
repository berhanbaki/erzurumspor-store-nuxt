# AGENTS.md — Yapay Zeka Kodlama Ajanı Kural Dosyası

Bu dosya, **Dadaş Store (`erzurumsporfkstore.org` klonu)** projesinde çalışan tüm yapay zeka sohbet araçları ve kodlama ajanları için bağlayıcı mimari, kod kalitesi ve güvenlik kurallarını tanımlar.

## 1. Teknoloji Yığını (Zorunlu)
- **Çatı:** Nuxt 3 (dosya tabanlı yönlendirme, layouts, middleware, `routeRules`)
- **Bileşen Yapısı:** Vue 3 `<script setup lang="ts">` (Composition API). **Options API kesinlikle yasaktır.**
- **Dil:** TypeScript (`strict: true`, `noImplicitAny: true`).
- **Durum Yönetimi:** Pinia (`stores/auth.ts`, `cart.ts`, `favorites.ts`, `catalog.ts`, `ui.ts`).
- **Katalog API:** Yerel Express 4 + JSON dosyaları (`server-api/index.mjs`, port `3001`). `json-server` kullanılmaz.
- **Bulut Veritabanı ve Kimlik:** Firebase Authentication + Cloud Firestore (`plugins/firebase.client.ts`).

## 2. Atomic Design ve Bağımlılık Yönü Kuralları
Bileşen bağımlılığı **yalnızca yukarı yönlü** olmalıdır:
1. **`components/atoms/`**: En küçük tek sorumlu arayüz parçasıdır. Başka bir bileşeni, Pinia store'unu veya API çağrısını içe aktaramaz.
2. **`components/molecules/`**: Yalnızca atomların birleşimidir. Sadece `props` ve `emit` ile çalışır; Pinia store'larına veya veri çekme işlevlerine doğrudan erişemez.
3. **`components/organisms/`**: Bağımsız arayüz bölümleridir. Atom, molecule, composable ve Pinia store kullanabilir.
4. **`layouts/` (Templates)**: Yalnızca sayfa iskeleti ve `<slot />` yerleşimi sağlar.
5. **`pages/`**: Rotalara karşılık gelir; SSR/CSR verisini çeker (`useAsyncData`, composable) ve organism'leri bir araya getirir.

## 3. TypeScript ve İsimlendirme Kuralları
- Açık `any` kullanımı (`: any`, `as any`, `<any>`) **kesinlikle yasaktır**.
- Tüm paylaşılan arayüz ve tipler `types/index.ts` altında tanımlanır.
- Bileşen adları `PascalCase` (ör. `AppButton.vue`, `ProductCard.vue`, `MiniCartDrawer.vue`), composable'lar `use` ön ekiyle `camelCase` (`useCart.ts`), Pinia store'ları tekil/alan adıyla `camelCase` (`cart.ts`) isimlendirilir.

## 4. Render Stratejisi ve Hidrasyon Kuralları
- `nuxt.config.ts` içindeki `routeRules` sayfa türüne göre korunur: Katalog sayfaları **SSR**, bilgilendirme sayfaları **SSG (`prerender: true`)**, kullanıcı/sepet/ödeme sayfaları **CSR (`ssr: false`)**.
- SSR sayfalarında `window` ve `localStorage` doğrudan setup içinde çağrılmaz; yalnızca `onMounted` içinde veya `import.meta.client` korumasıyla kullanılır.
- İstemciye bağlı sayaçlar (ör. header sepet rozeti) hidrasyon uyuşmazlığını önlemek için `<ClientOnly>` ile sarmalanır.

## 5. Yapılmaması Gerekenler (Kesin Yasaklar)
- Hedef siteye (`erzurumsporfkstore.org`) otomatik veri çekme (scraping) yapılmaz.
- Hedef sitenin telifli logosu veya gerçek ürün fotoğrafları kopyalanmaz; yalnızca özgün SVG yer tutucular ve sentetik veriler kullanılır.
- API anahtarları veya `.env` içeriği repoya ve ajan bağlamına eklenmez; yalnızca `.env.example` paylaşılır.
- Test edilmemiş, çalıştırılmamış veya uydurma paket/API içeren kodlar commit edilmez.
