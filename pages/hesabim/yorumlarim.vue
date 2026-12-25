<script setup lang="ts">
import type { Review } from '~/types'
import { useOrders } from '~/composables/useOrders'
import { useToast } from '~/composables/useToast'

useSeoMeta({ title: 'Yorumlarım' })

const { fetchMyReviews, deleteReview } = useOrders()
const toast = useToast()

const reviews = ref<Review[]>([])
const loading = ref(true)

onMounted(async () => {
  reviews.value = await fetchMyReviews()
  loading.value = false
})

async function handleDelete(id: string) {
  await deleteReview(id)
  reviews.value = reviews.value.filter((r) => r.id !== id)
  toast.info('Değerlendirmeniz silindi.')
}
</script>

<template>
  <div class="card card-body">
    <h1 class="section-title mb-4">Değerlendirmelerim</h1>
    <AppSpinner v-if="loading" />
    <EmptyState
      v-else-if="reviews.length === 0"
      title="Henüz yorum yazmadınız"
      description="Ürün detay sayfalarından ürünler hakkındaki görüşlerinizi paylaşabilirsiniz."
      action-text="Ürünlere Göz At"
      action-to="/arama"
    />
    <div v-else>
      <div v-for="rev in reviews" :key="rev.id" class="mb-4">
        <NuxtLink :to="`/urun/${rev.productId}`" class="text-sm font-bold text-primary">
          {{ rev.productName }} →
        </NuxtLink>
        <ReviewItem :review="rev" can-delete class="mt-2" @delete="handleDelete" />
      </div>
    </div>
  </div>
</template>
