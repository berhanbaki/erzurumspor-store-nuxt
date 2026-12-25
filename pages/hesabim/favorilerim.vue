<script setup lang="ts">
import type { Product } from '~/types'
import { useFavoritesStore } from '~/stores/favorites'
import { useProducts } from '~/composables/useProducts'

useSeoMeta({ title: 'Favorilerim' })

const favStore = useFavoritesStore()
const { fetchProductById } = useProducts()

const favProducts = ref<Product[]>([])
const loading = ref(true)

async function loadFavorites() {
  loading.value = true
  const ids = [...favStore.productIds]
  const results = await Promise.all(ids.map((id) => fetchProductById(id).catch(() => null)))
  favProducts.value = results.filter((p): p is Product => p !== null)
  loading.value = false
}

watch(() => favStore.productIds.length, () => {
  void loadFavorites()
})

onMounted(() => {
  void loadFavorites()
})
</script>

<template>
  <div class="card card-body">
    <h1 class="section-title mb-4">Favori Ürünlerim ({{ favProducts.length }})</h1>
    <ProductGrid
      :products="favProducts"
      :loading="loading"
      empty-title="Favori listeniz boş"
      empty-description="Beğendiğiniz formaları ve ürünleri kalp ikonuna tıklayarak favorilerinize ekleyebilirsiniz."
    />
  </div>
</template>
