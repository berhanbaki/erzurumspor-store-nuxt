# Dadaş Store — Erzurumspor FK Store (`erzurumsporfkstore.org`) Nuxt 3 E-Ticaret Ön Yüz Klonu

Web Programlama Dersi Dönem Projesi kapsamında geliştirilmiş; **Nuxt 3, Vue 3 (Composition API), Strict TypeScript, Pinia, Atomic Design, Express Yerel JSON API ve Firebase (Auth + Firestore)** tabanlı tam kapsamlı e-ticaret uygulamasıdır.

## 1. Hedef Site ve Seçim Gerekçesi
- **Hedef Site:** `https://erzurumsporfkstore.org` (Erzurumspor FK Resmi Taraftar Mağazası)
- **Seçim Gerekçesi:** Gerçek bir spor kulübü mağazası olarak maç formaları, taraftar formaları, erkek/kadın/çocuk giyim, kışlık ürünler, bayrak ve aksesuar gibi zengin çok katmanlı kategorilere; marka filtrelemesine, beden varyantlarına, çok adımlı sepet/ödeme akışına ve kurumsal bilgilendirme sayfalarına (iade, gizlilik, teslimat, iletişim, hakkımızda) sahip olması nedeniyle 15+ sayfa ve tüm e-ticaret pencerelerini kapsayan ideal bir hedef sitedir.
- **Etik ve Telif Notu:** Bu proje yalnızca eğitim amaçlıdır; ticari kullanılmaz ve yayımlanmaz. Hedef sitenin orijinal logosu, ürün fotoğrafları ve verileri kopyalanmamış; hedef siteye otomatik veri kazıma (scraping) yapılmamıştır. Tüm görseller proje içinde üretilmiş telifsiz özgün SVG yer tutucular, ürün ve marka verileri ise sentetik örnek verilerdir.

## 2. Kurulum ve Çalıştırma

### Ön Koşullar
- Node.js 18+ (önerilen: Node 20 LTS)
- npm 9+

### Adım Adım Kurulum
```bash
# 1. Bağımlılıkları yükleyin
npm install

# 2. Ortam değişkenleri dosyasını oluşturun
cp .env.example .env
# (Windows PowerShell: Copy-Item .env.example .env)
```

> **Not:** `.env` dosyasına kendi Firebase proje anahtarlarınızı girerseniz uygulama gerçek **Firebase Authentication + Cloud Firestore** ile çalışır. Anahtarlar henüz doldurulmamışsa uygulama otomatik olarak **Yerel Demo Modu**nda hatasız çalışır (`test@dadasstore.com` / `123456`).

### Uygulamayı Başlatma (2 Komut veya Tek Komut)
```bash
# Terminal 1 — Yerel Express Katalog API (http://localhost:3001/api)
npm run api

# Terminal 2 — Nuxt 3 Ön Yüz Uygulaması (http://localhost:3000)
npm run dev
```

Veya tek komutla her ikisini birden başlatmak için:
```bash
npm run start:all
```

### Derleme, Statik Üretim ve Test Komutları
```bash
npm run build      # SSR üretim derlemesi
npm run generate   # SSG statik HTML üretimi
npm run typecheck  # TypeScript strict tip denetimi
npm run test       # Vitest birim testleri (Bonus)
```

## 3. Klasör Yapısı
```text
├── assets/css/main.css         # Erzurumspor Mavi-Beyaz tasarım sistemi ve 3 kırılımlı responsive kurallar
├── components/
│   ├── atoms/                  # 16 Atom bileşeni (Store/API bağımlılığı yok)
│   ├── molecules/              # 14 Molecule bileşeni (Yalnızca prop/emit + atomlar)
│   └── organisms/              # 12 Organism bileşeni (Header, Footer, Drawer, Modal, Grid vb.)
├── composables/                # 7 Composable (useAuth, useCart, useProducts, useDebounce, useFormValidation, useToast, useOrders)
├── layouts/                    # 4 Template/Layout (default, auth, checkout, account)
├── middleware/                 # 3 Route Middleware (auth, guest, cart-not-empty)
├── pages/                      # 27 Sayfa (Dinamik ve iç içe rotalar dahil)
├── plugins/firebase.client.ts  # İstemci tarafı Firebase Auth & Firestore eklentisi
├── public/images/              # Telifsiz özgün SVG amblem, banner ve ürün görselleri
├── server-api/                 # Express 4 sunucusu (16 endpoint) + data/*.json (108 ürün)
├── stores/                     # 5 Pinia Store (auth, cart, favorites, catalog, ui)
├── tests/                      # Vitest birim testleri
├── types/index.ts              # 20+ merkezi strict TypeScript arayüzü
├── utils/formatters.ts         # Para birimi, tarih ve kart maskeleme yardımcıları
├── firestore.rules             # Cloud Firestore kullanıcı bazlı güvenlik kuralları
├── AGENTS.md                   # Yapay zeka ajanı kuralları
├── AI-LOG.md                   # 14 kayıtlı yapay zeka kullanım günlüğü
└── .env.example                # Örnek ortam değişkenleri şablonu
```

## 4. Sayfa Listesi ve Render Stratejisi Tablosu (`routeRules`)

| Rota | Sayfa Dosyası | Render Modu | Gerekçe |
| :--- | :--- | :---: | :--- |
| `/` | `pages/index.vue` | **SSR** | Ana vitrin; SEO ve ilk içerik boyama hızı kritiktir. |
| `/kategori/[slug]` | `pages/kategori/[slug].vue` | **SSR** | Dinamik kategori kataloğu; arama motorlarınca indekslenmeli. |
| `/urun/[id]` | `pages/urun/[id].vue` | **SSR** | Ürün detay, fiyat ve stok sık değişir; Open Graph / SEO gerektirir. |
| `/arama` | `pages/arama.vue` | **SSR** | Sorgu tabanlı dinamik katalog sonuçları. |
| `/markalar` | `pages/markalar/index.vue` | **SSR** | Herkese açık marka dizini; SEO uyumlu. |
| `/markalar/[slug]` | `pages/markalar/[slug].vue` | **SSR** | Markaya özel dinamik ürün listeleme. |
| `/kampanyalar` | `pages/kampanyalar.vue` | **SSR** | Kampanya ve indirimler sık güncellenir; SEO gerektirir. |
| `/sayfa/hakkimizda` | `pages/sayfa/hakkimizda.vue` | **SSG (prerender)** | Statik kurumsal içerik; derleme anında HTML üretilir. |
| `/sayfa/sss` | `pages/sayfa/sss.vue` | **SSG (prerender)** | Nadiren değişen yardım içeriği; CDN'den anında sunulur. |
| `/sayfa/iletisim` | `pages/sayfa/iletisim.vue` | **SSG (prerender)** | Statik bilgi sayfası, form istemcide API'ye gönderilir. |
| `/sayfa/gizlilik-sozlesmesi` | `pages/sayfa/gizlilik-sozlesmesi.vue` | **SSG (prerender)** | Sabit hukuki metin; statik üretim idealdir. |
| `/sayfa/iade-politikasi` | `pages/sayfa/iade-politikasi.vue` | **SSG (prerender)** | Sabit iade prosedürü; statik HTML olarak üretilir. |
| `/sayfa/kullanim-kosullari` | `pages/sayfa/kullanim-kosullari.vue` | **SSG (prerender)** | Sabit kullanım şartları; statik üretim idealdir. |
| `/sepet` | `pages/sepet.vue` | **CSR (`ssr: false`)** | Kullanıcıya özel sepet verisi; SEO gerekmez. |
| `/odeme` | `pages/odeme.vue` | **CSR (`ssr: false`)** | Oturum ve sepet korumalı çok adımlı ödeme akışı. |
| `/siparis-onay/[id]` | `pages/siparis-onay/[id].vue` | **CSR (`ssr: false`)** | Kişisel sipariş özeti; indekslenmemelidir. |
| `/giris`, `/kayit`, `/sifre-sifirla` | `pages/giris.vue` vb. | **CSR (`ssr: false`)** | Kimlik doğrulama formları; istemci odaklıdır. |
| `/hesabim/*` (7 sayfa) | `pages/hesabim/**` | **CSR (`ssr: false`)** | Yalnızca oturum açmış kullanıcıya özel profil, sipariş, adres, favori, yorum alanları. |
| `/*` & Hata | `pages/[...slug].vue`, `error.vue` | **Sistem** | 404 ve genel hata yönetimi. |

**Özet Dağılım:** 7 SSR + 6 SSG + 13 CSR + 404/Hata (Asgari 6 SSR / 4 SSG / 2 CSR fazlasıyla karşılanmıştır).

## 5. Express Yerel JSON API Uçları (`http://localhost:3001/api`)
1. `GET /api/health` — Sunucu sağlık ve katalog istatistikleri
2. `GET /api/products` — Filtreleme (`category`, `brand`, `size`, `minPrice`, `maxPrice`, `inStock`, `onSale`, `q`), sıralama (`popular`, `price_asc`, `price_desc`, `newest`, `rating`), sayfalama (`page`, `limit`)
3. `GET /api/products/featured` — Öne çıkan ürünler
4. `GET /api/products/new-arrivals` — Yeni sezon ürünler
5. `GET /api/products/bestsellers` — Çok satanlar
6. `GET /api/products/:id` — Ürün detayı
7. `GET /api/products/:id/related` — Benzer ürünler
8. `GET /api/categories` — 12 kategori ve ürün sayıları
9. `GET /api/categories/:slug` — Kategori detayı + filtre/sıralama/sayfalamalı ürünler
10. `GET /api/brands` — 8 marka ve ürün sayıları
11. `GET /api/brands/:slug` — Marka detayı + ürünleri
12. `GET /api/campaigns` — 6 aktif kampanya ve kupon kodları
13. `GET /api/banners` — 4 ana sayfa slider bannerı
14. `GET /api/search/suggestions?q=...` — Canlı arama önerileri
15. `POST /api/contact` — İletişim formu kaydı
16. `POST /api/newsletter` — E-bülten aboneliği

## 6. Firebase Koleksiyonları ve Güvenlik Kuralları
- **Auth:** E-posta / Şifre ile kayıt, giriş, çıkış ve şifre sıfırlama.
- **Firestore Koleksiyonları (6 adet):** `users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`.
- **Güvenlik Kuralları:** `firestore.rules` dosyasında her kullanıcının yalnızca kendi `uid` değerine ait verilere erişebilmesi tanımlanmıştır.

## 7. Bilinen Sınırlamalar
- Gerçek ödeme ağ geçidi (iyzico/PayTR) ve gerçek kargo API entegrasyonu gereksinim belgesi uyarınca simüle edilmiştir.
- Ürün fotoğrafları telif kuralları gereği özgün vektörel SVG yer tutucularla temsil edilmiştir.
- `.env` içinde Firebase anahtarları tanımlanmadığında uygulama otomatik olarak tarayıcı `localStorage` destekli demo modunda çalışır; canlı bulut senkronizasyonu için Firebase proje anahtarlarının `.env` dosyasına girilmesi gerekir.
