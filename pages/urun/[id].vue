<script setup lang="ts">
import type { Review } from '~/types'
import { useAuth } from '~/composables/useAuth'
import { useCart } from '~/composables/useCart'
import { useOrders } from '~/composables/useOrders'
import { useProducts } from '~/composables/useProducts'
import { useToast } from '~/composables/useToast'
import { useFavoritesStore } from '~/stores/favorites'
import { useUiStore } from '~/stores/ui'

const route = useRoute()
const id = computed(() => String(route.params.id || ''))
const { fetchProductById, fetchRelatedProducts } = useProducts()
const { addToCart } = useCart()
const { fetchProductReviews, addReview, deleteReview } = useOrders()
const auth = useAuth()
const favStore = useFavoritesStore()
const uiStore = useUiStore()
const toast = useToast()

const { data: productData, pending, error } = await useAsyncData(
  () => `product-${id.value}`,
  async () => {
    const [product, related] = await Promise.all([
      fetchProductById(id.value),
      fetchRelatedProducts(id.value).catch(() => []),
    ])
    return { product, related }
  },
  { watch: [id] }
)

if (!pending.value && !productData.value?.product && !error.value) {
  throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı' })
}

const product = computed(() => productData.value?.product ?? null)

useSeoMeta({
  title: () => product.value?.name || 'Ürün Detayı',
  description: () => product.value?.shortDescription || 'Dadaş Store ürün detay sayfası.',
  ogTitle: () => product.value?.name || 'Ürün Detayı',
  ogDescription: () => product.value?.shortDescription || '',
})

const activeImage = ref('')
const selectedSize = ref('')
const quantity = ref(1)
const reviews = ref<Review[]>([])
const newRating = ref(5)
const newComment = ref('')

watch(
  product,
  (prd) => {
    if (prd) {
      activeImage.value = prd.images[0] || prd.image
      selectedSize.value = prd.sizes[0] || 'Standart'
      quantity.value = 1
    }
  },
  { immediate: true }
)

onMounted(async () => {
  if (id.value) {
    reviews.value = await fetchProductReviews(id.value)
  }
})

function handleAddToCart() {
  if (!product.value) return
  addToCart(product.value, selectedSize.value, quantity.value, true)
}

function handleToggleFav() {
  if (!product.value) return
  const added = favStore.toggleFavorite(product.value.id)
  toast.info(added ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')
}

async function submitReview() {
  if (!auth.isAuthenticated.value) {
    uiStore.openAuthModal('login')
    return
  }
  if (!product.value || newComment.value.trim().length < 5) {
    toast.warning('Lütfen en az 5 karakterlik bir yorum yazınız.')
    return
  }
  const created = await addReview({
    productId: product.value.id,
    productName: product.value.name,
    rating: newRating.value,
    comment: newComment.value,
  })
  if (created) {
    reviews.value.unshift(created)
    newComment.value = ''
    toast.success('Değerlendirmeniz yayınlandı!')
  }
}

async function handleDeleteReview(revId: string) {
  await deleteReview(revId)
  reviews.value = reviews.value.filter((r) => r.id !== revId)
  toast.info('Yorumunuz silindi.')
}
</script>

<template>
  <div class="container section">
    <AppSpinner v-if="pending" label="Ürün detayları yükleniyor..." />
    <AppAlert v-else-if="error || !product" variant="danger">
      Ürün bilgileri yüklenemedi.
    </AppAlert>

    <template v-else>
      <BreadcrumbNav
        :items="[
          { label: 'Ana Sayfa', to: '/' },
          { label: product.categoryName, to: `/kategori/${product.categorySlug}` },
          { label: product.name },
        ]"
      />

      <div class="card card-body product-detail-grid">
        <!-- Galeri -->
        <div>
          <div class="main-gallery-box">
            <img :src="activeImage || product.image" :alt="product.name">
          </div>
          <div v-if="product.images.length > 1" class="thumb-row mt-4">
            <button
              v-for="img in product.images"
              :key="img"
              type="button"
              class="thumb-btn"
              :class="{ active: activeImage === img }"
              @click="activeImage = img"
            >
              <img :src="img" :alt="product.name">
            </button>
          </div>
        </div>

        <!-- Detaylar -->
        <div>
          <div class="flex items-center gap-2 mb-2">
            <NuxtLink :to="`/markalar/${product.brandSlug}`">
              <AppBadge variant="primary">{{ product.brandName }}</AppBadge>
            </NuxtLink>
            <AppBadge variant="neutral">Stok Kodu: {{ product.sku }}</AppBadge>
            <AppBadge :variant="product.inStock ? 'success' : 'danger'">
              {{ product.inStock ? `Stokta (${product.stock})` : 'Tükendi' }}
            </AppBadge>
          </div>

          <h1 style="margin: 8px 0; font-size: 1.65rem; color: var(--brand-navy);">
            {{ product.name }}
          </h1>

          <AppRating :rating="product.rating" :count="product.reviewCount" />

          <ProductPriceBox
            :price="product.price"
            :old-price="product.oldPrice"
            :discount-percent="product.discountPercent"
            size="lg"
            class="mt-4"
          />

          <p class="text-muted mt-4">{{ product.description }}</p>

          <AppDivider />

          <div class="mb-4">
            <div class="text-sm font-bold mb-2">Beden / Varyant: {{ selectedSize }}</div>
            <SizeSelector v-model="selectedSize" :sizes="product.sizes" />
          </div>

          <div class="flex items-center gap-3 flex-wrap mt-4">
            <QuantitySelector v-model="quantity" :max="Math.max(1, product.stock)" />
            <AppButton
              variant="primary"
              size="lg"
              :disabled="!product.inStock"
              @click="handleAddToCart"
            >
              <AppIcon name="cart" :size="18" />
              {{ product.inStock ? 'Sepete Ekle' : 'Stokta Yok' }}
            </AppButton>
            <ClientOnly>
              <AppButton variant="outline" size="lg" @click="handleToggleFav">
                <AppIcon :name="favStore.isFavorite(product.id) ? 'heart-filled' : 'heart'" :size="18" />
                {{ favStore.isFavorite(product.id) ? 'Favoride' : 'Favorile' }}
              </AppButton>
            </ClientOnly>
          </div>

          <AppDivider />

          <h3 style="margin: 0 0 10px; font-size: 1rem;">Teknik Özellikler</h3>
          <table class="spec-table">
            <tbody>
              <tr v-for="(val, key) in product.specs" :key="key">
                <th>{{ key }}</th>
                <td>{{ val }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Yorumlar -->
      <section class="section">
        <h2 class="section-title mb-4">Ürün Değerlendirmeleri ({{ reviews.length }})</h2>
        <div class="grid-2">
          <div>
            <ReviewItem
              v-for="rev in reviews"
              :key="rev.id"
              :review="rev"
              :can-delete="auth.user.value?.uid === rev.userId"
              @delete="handleDeleteReview"
            />
            <AppAlert v-if="reviews.length === 0" variant="info">
              Bu ürün için henüz yorum yapılmamış. İlk yorumu siz yazın!
            </AppAlert>
          </div>

          <div class="card card-body">
            <h3 style="margin: 0 0 12px;">Yorum Yaz</h3>
            <form @submit.prevent="submitReview">
              <FormField label="Puanınız">
                <div class="flex gap-2">
                  <AppTag
                    v-for="n in [5, 4, 3, 2, 1]"
                    :key="n"
                    clickable
                    :active="newRating === n"
                    @click="newRating = n"
                  >
                    {{ n }} ★
                  </AppTag>
                </div>
              </FormField>
              <FormField label="Yorumunuz" required>
                <AppTextarea v-model="newComment" :rows="3" placeholder="Ürün hakkındaki deneyiminizi paylaşın..." />
              </FormField>
              <AppButton type="submit" variant="primary">Yorumu Gönder</AppButton>
            </form>
          </div>
        </div>
      </section>

      <!-- Benzer Ürünler -->
      <section v-if="(productData?.related?.length ?? 0) > 0" class="section">
        <h2 class="section-title mb-4">Benzer Ürünler</h2>
        <ProductGrid :products="productData?.related ?? []" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.main-gallery-box {
  background: var(--brand-bg);
  border-radius: var(--radius-md);
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 360px;
}
.main-gallery-box img { max-height: 340px; object-fit: contain; }
.thumb-row { display: flex; gap: 10px; }
.thumb-btn {
  width: 72px;
  height: 72px;
  border: 2px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 4px;
  background: #fff;
  cursor: pointer;
}
.thumb-btn.active { border-color: var(--brand-primary); }
.spec-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
.spec-table th, .spec-table td {
  padding: 8px 10px;
  border-bottom: 1px solid var(--border);
  text-align: left;
}
.spec-table th { width: 40%; color: var(--text-muted); font-weight: 600; }
</style>
