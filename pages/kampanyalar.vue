<script setup lang="ts">
import type { ApiResponse, Campaign, PaginatedResponse, Product } from '~/types'
import { useToast } from '~/composables/useToast'
import { formatDateTR } from '~/utils/formatters'

useSeoMeta({
  title: 'Kampanyalar & İndirimler',
  description: 'Dadaş Store aktif indirim kuponları ve kampanyalı taraftar ürünleri.',
})

const apiBase = useRuntimeConfig().public.apiBase
const toast = useToast()

const { data, pending, error } = await useAsyncData('campaigns-page', async () => {
  const [cmpRes, saleRes] = await Promise.all([
    $fetch<ApiResponse<Campaign[]>>(`${apiBase}/campaigns`),
    $fetch<ApiResponse<PaginatedResponse<Product>>>(`${apiBase}/products?onSale=true&limit=8`),
  ])
  return {
    campaigns: cmpRes.data ?? [],
    saleProducts: saleRes.data?.items ?? [],
  }
})

async function copyCoupon(code: string) {
  if (import.meta.client && navigator.clipboard) {
    await navigator.clipboard.writeText(code)
  }
  toast.success(`${code} kupon kodu kopyalandı! Sepette kullanabilirsiniz.`)
}
</script>

<template>
  <div class="container section">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kampanyalar' }]" />
    <h1 class="section-title">Kampanyalar & Fırsatlar</h1>
    <p class="section-subtitle mb-4">Kupon kodlarını kopyalayıp sepet aşamasında anında indirim kazanın.</p>

    <AppSpinner v-if="pending" />
    <AppAlert v-else-if="error" variant="danger">Kampanyalar yüklenemedi.</AppAlert>

    <template v-else>
      <div class="grid-3 mb-4">
        <div v-for="cmp in data?.campaigns ?? []" :key="cmp.id" class="card card-body">
          <div class="flex justify-between items-center mb-2">
            <AppBadge variant="danger">%{{ cmp.discountRate }} İndirim</AppBadge>
            <span class="text-xs text-muted">Son gün: {{ formatDateTR(cmp.validUntil) }}</span>
          </div>
          <h3 style="margin: 8px 0; color: var(--brand-navy);">{{ cmp.title }}</h3>
          <p class="text-sm text-muted">{{ cmp.description }}</p>
          <div class="flex gap-2 mt-4">
            <AppButton variant="secondary" size="sm" block @click="copyCoupon(cmp.couponCode)">
              <AppIcon name="tag" :size="14" /> {{ cmp.couponCode }} Kopyala
            </AppButton>
            <NuxtLink :to="`/kategori/${cmp.categorySlug}`">
              <AppButton variant="outline" size="sm">Ürünler</AppButton>
            </NuxtLink>
          </div>
        </div>
      </div>

      <section class="section">
        <h2 class="section-title mb-4">İndirimdeki Seçili Ürünler</h2>
        <ProductGrid :products="data?.saleProducts ?? []" />
      </section>
    </template>
  </div>
</template>
