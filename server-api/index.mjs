import express from 'express'
import cors from 'cors'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = Number(process.env.API_PORT || 3001)

app.use(cors())
app.use(express.json())

const loadJson = (filename) => {
  const filePath = join(__dirname, 'data', filename)
  return JSON.parse(readFileSync(filePath, 'utf-8'))
}

const products = loadJson('products.json')
const categories = loadJson('categories.json')
const brands = loadJson('brands.json')
const banners = loadJson('banners.json')
const campaigns = loadJson('campaigns.json')

function filterAndSortProducts(list, query) {
  let result = [...list]

  if (query.category) {
    const cats = String(query.category).split(',').map((s) => s.trim().toLowerCase())
    result = result.filter((p) => cats.includes(p.categorySlug.toLowerCase()))
  }

  if (query.brand) {
    const brs = String(query.brand).split(',').map((s) => s.trim().toLowerCase())
    result = result.filter((p) => brs.includes(p.brandSlug.toLowerCase()))
  }

  if (query.size) {
    const sz = String(query.size).trim().toLowerCase()
    result = result.filter((p) => p.sizes.some((s) => s.toLowerCase() === sz))
  }

  if (query.minPrice !== undefined && query.minPrice !== '') {
    const min = Number(query.minPrice)
    if (!Number.isNaN(min)) result = result.filter((p) => p.price >= min)
  }

  if (query.maxPrice !== undefined && query.maxPrice !== '') {
    const max = Number(query.maxPrice)
    if (!Number.isNaN(max)) result = result.filter((p) => p.price <= max)
  }

  if (query.inStock === 'true') {
    result = result.filter((p) => p.inStock)
  }

  if (query.onSale === 'true') {
    result = result.filter((p) => p.discountPercent > 0)
  }

  if (query.isFeatured === 'true') {
    result = result.filter((p) => p.isFeatured)
  }

  if (query.isNew === 'true') {
    result = result.filter((p) => p.isNew)
  }

  if (query.q) {
    const term = String(query.q).trim().toLocaleLowerCase('tr-TR')
    result = result.filter(
      (p) =>
        p.name.toLocaleLowerCase('tr-TR').includes(term) ||
        p.categoryName.toLocaleLowerCase('tr-TR').includes(term) ||
        p.brandName.toLocaleLowerCase('tr-TR').includes(term) ||
        p.sku.toLocaleLowerCase('tr-TR').includes(term)
    )
  }

  const sort = String(query.sort || 'popular')
  switch (sort) {
    case 'price_asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price_desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'newest':
      result.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'popular':
    default:
      result.sort((a, b) => b.reviewCount - a.reviewCount)
      break
  }

  const page = Math.max(1, Number(query.page) || 1)
  const limit = Math.min(48, Math.max(1, Number(query.limit) || 12))
  const total = result.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const start = (page - 1) * limit
  const items = result.slice(start, start + limit)

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  }
}

// 1. Sağlık kontrolü
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      service: 'erzstore-express-api',
      productCount: products.length,
      categoryCount: categories.length,
      brandCount: brands.length,
    },
  })
})

// 2. Ürün listesi (filtreleme, sıralama, arama, sayfalama)
app.get('/api/products', (req, res) => {
  const payload = filterAndSortProducts(products, req.query)
  res.json({ success: true, data: payload })
})

// 3. Öne çıkan ürünler
app.get('/api/products/featured', (req, res) => {
  const limit = Math.min(24, Math.max(1, Number(req.query.limit) || 8))
  const featured = products.filter((p) => p.isFeatured).slice(0, limit)
  res.json({ success: true, data: featured })
})

// 4. Yeni sezon ürünler
app.get('/api/products/new-arrivals', (req, res) => {
  const limit = Math.min(24, Math.max(1, Number(req.query.limit) || 8))
  const items = products.filter((p) => p.isNew).slice(0, limit)
  res.json({ success: true, data: items })
})

// 5. Çok satanlar
app.get('/api/products/bestsellers', (req, res) => {
  const limit = Math.min(24, Math.max(1, Number(req.query.limit) || 8))
  const items = [...products]
    .filter((p) => p.isBestseller)
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit)
  res.json({ success: true, data: items })
})

// 6. Tekil ürün detayı (id veya slug)
app.get('/api/products/:id', (req, res) => {
  const key = req.params.id
  const product = products.find((p) => p.id === key || p.slug === key)
  if (!product) {
    return res.status(404).json({
      success: false,
      error: { code: 'PRODUCT_NOT_FOUND', message: 'Aranan ürün bulunamadı.' },
    })
  }
  return res.json({ success: true, data: product })
})

// 7. Benzer ürünler
app.get('/api/products/:id/related', (req, res) => {
  const key = req.params.id
  const current = products.find((p) => p.id === key || p.slug === key)
  if (!current) {
    return res.status(404).json({
      success: false,
      error: { code: 'PRODUCT_NOT_FOUND', message: 'Ürün bulunamadı.' },
    })
  }
  const related = products
    .filter((p) => p.categorySlug === current.categorySlug && p.id !== current.id)
    .slice(0, 4)
  return res.json({ success: true, data: related })
})

// 8. Tüm kategoriler (ürün sayıları ile)
app.get('/api/categories', (_req, res) => {
  const enriched = categories.map((cat) => ({
    ...cat,
    productCount: products.filter((p) => p.categorySlug === cat.slug).length,
  }))
  res.json({ success: true, data: enriched })
})

// 9. Tekil kategori detayı ve filtrelenmiş/sıralanmış ürünleri
app.get('/api/categories/:slug', (req, res) => {
  const cat = categories.find((c) => c.slug === req.params.slug)
  if (!cat) {
    return res.status(404).json({
      success: false,
      error: { code: 'CATEGORY_NOT_FOUND', message: 'Kategori bulunamadı.' },
    })
  }
  const catProducts = products.filter((p) => p.categorySlug === cat.slug)
  const payload = filterAndSortProducts(catProducts, req.query)
  return res.json({
    success: true,
    data: {
      category: { ...cat, productCount: catProducts.length },
      ...payload,
    },
  })
})

// 10. Tüm markalar (ürün sayıları ile)
app.get('/api/brands', (_req, res) => {
  const enriched = brands.map((br) => ({
    ...br,
    productCount: products.filter((p) => p.brandSlug === br.slug).length,
  }))
  res.json({ success: true, data: enriched })
})

// 11. Marka detayı ve ürünleri
app.get('/api/brands/:slug', (req, res) => {
  const brand = brands.find((b) => b.slug === req.params.slug)
  if (!brand) {
    return res.status(404).json({
      success: false,
      error: { code: 'BRAND_NOT_FOUND', message: 'Marka bulunamadı.' },
    })
  }
  const brandProducts = products.filter((p) => p.brandSlug === brand.slug)
  const payload = filterAndSortProducts(brandProducts, req.query)
  return res.json({
    success: true,
    data: {
      brand: { ...brand, productCount: brandProducts.length },
      ...payload,
    },
  })
})

// 12. Aktif kampanyalar
app.get('/api/campaigns', (_req, res) => {
  res.json({ success: true, data: campaigns })
})

// 13. Ana sayfa bannerları
app.get('/api/banners', (_req, res) => {
  res.json({ success: true, data: banners })
})

// 14. Canlı arama önerileri
app.get('/api/search/suggestions', (req, res) => {
  const term = String(req.query.q || '').trim().toLocaleLowerCase('tr-TR')
  if (term.length < 2) {
    return res.json({ success: true, data: [] })
  }
  const matched = products
    .filter(
      (p) =>
        p.name.toLocaleLowerCase('tr-TR').includes(term) ||
        p.categoryName.toLocaleLowerCase('tr-TR').includes(term) ||
        p.sku.toLocaleLowerCase('tr-TR').includes(term)
    )
    .slice(0, 6)
    .map((p) => ({
      id: p.id,
      name: p.name,
      categoryName: p.categoryName,
      price: p.price,
      image: p.image,
    }))
  return res.json({ success: true, data: matched })
})

// 15. İletişim formu simülasyonu
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body || {}
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: { code: 'VALIDATION_ERROR', message: 'Ad, e-posta ve mesaj alanları zorunludur.' },
    })
  }
  return res.status(201).json({
    success: true,
    data: {
      ticketId: `TKT-${Date.now()}`,
      subject: subject || 'Genel Destek',
      receivedAt: new Date().toISOString(),
    },
  })
})

// 16. E-Bülten aboneliği simülasyonu
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body || {}
  if (!email || !String(email).includes('@')) {
    return res.status(400).json({
      success: false,
      error: { code: 'INVALID_EMAIL', message: 'Geçerli bir e-posta adresi giriniz.' },
    })
  }
  return res.status(201).json({
    success: true,
    data: { email, subscribedAt: new Date().toISOString() },
  })
})

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'ENDPOINT_NOT_FOUND', message: 'API ucu bulunamadı.' },
  })
})

app.listen(PORT, () => {
  console.log(`[Dadaş Store API] http://localhost:${PORT}/api üzerinde çalışıyor (${products.length} ürün).`)
})
