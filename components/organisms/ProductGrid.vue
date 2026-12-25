<script setup lang="ts">
import type { Product } from '~/types'
import { useCart } from '~/composables/useCart'
import { useFavoritesStore } from '~/stores/favorites'
import { useUiStore } from '~/stores/ui'
import { useToast } from '~/composables/useToast'

interface Props {
  products: Product[]
  loading?: boolean
  error?: string | null
  emptyTitle?: string
  emptyDescription?: string
}

withDefaults(defineProps<Props>(), {
  loading: false,
  error: null,
  emptyTitle: 'Ürün bulunamadı',
  emptyDescription: 'Seçtiğiniz filtrelere uygun ürün bulunamadı. Filtreleri temizleyip tekrar deneyebilirsiniz.',
})

const { addToCart } = useCart()
const favStore = useFavoritesStore()
const uiStore = useUiStore()
const toast = useToast()

function handleFavorite(productId: string) {
  const added = favStore.toggleFavorite(productId)
  toast.info(added ? 'Ürün favorilere eklendi.' : 'Ürün favorilerden çıkarıldı.')
}
</script>

<template>
  <div v-if="loading" class="grid-4">
    <div v-for="n in 8" :key="n" class="card card-body">
      <AppSkeleton height="190px" />
      <AppSkeleton height="16px" width="60%" class="mt-4" />
      <AppSkeleton height="20px" class="mt-2" />
      <AppSkeleton height="34px" class="mt-4" />
    </div>
  </div>

  <AppAlert v-else-if="error" variant="danger">
    {{ error }}
  </AppAlert>

  <EmptyState
    v-else-if="products.length === 0"
    :title="emptyTitle"
    :description="emptyDescription"
    action-text="Tüm Ürünlere Dön"
    action-to="/arama"
  />

  <div v-else class="grid-4">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      :is-favorite="favStore.isFavorite(product.id)"
      @add-to-cart="addToCart($event)"
      @toggle-favorite="handleFavorite"
      @quick-view="uiStore.openQuickView($event)"
    />
  </div>
</template>
