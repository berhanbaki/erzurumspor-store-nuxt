<script setup lang="ts">
import type { ProductSortOption } from '~/types'
import { useProducts } from '~/composables/useProducts'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { fetchBrandProducts } = useProducts()

const sort = ref<ProductSortOption>('popular')
const page = ref(1)

const { data, pending, error, refresh } = await useAsyncData(
  () => `brand-${slug.value}-${sort.value}-${page.value}`,
  () => fetchBrandProducts(slug.value, { sort: sort.value, page: page.value, limit: 12 }),
  { watch: [slug] }
)

if (!pending.value && !data.value && !error.value) {
  throw createError({ statusCode: 404, statusMessage: 'Marka bulunamadı' })
}

useSeoMeta({
  title: () => data.value?.brand.name || 'Marka',
  description: () => data.value?.brand.description || 'Markaya ait ürünler.',
})

const sortOptions = [
  { label: 'Popüler', value: 'popular' },
  { label: 'Fiyat: Artan', value: 'price_asc' },
  { label: 'Fiyat: Azalan', value: 'price_desc' },
  { label: 'En Yeniler', value: 'newest' },
]

function onSort(val: string) {
  sort.value = val as ProductSortOption
  page.value = 1
  void refresh()
}

function onPage(p: number) {
  page.value = p
  void refresh()
}
</script>

<template>
  <div class="container section">
    <BreadcrumbNav
      :items="[
        { label: 'Ana Sayfa', to: '/' },
        { label: 'Markalar', to: '/markalar' },
        { label: data?.brand.name || slug },
      ]"
    />

    <div class="card card-body mb-4 flex items-center justify-between flex-wrap gap-4">
      <div class="flex items-center gap-4">
        <img :src="data?.brand.logo || '/images/logo-emblem.svg'" :alt="data?.brand.name" width="56" height="56">
        <div>
          <h1 class="section-title">{{ data?.brand.name }}</h1>
          <p class="section-subtitle">{{ data?.brand.description }}</p>
        </div>
      </div>
      <AppSelect :model-value="sort" :options="sortOptions" @update:model-value="onSort" />
    </div>

    <ProductGrid :products="data?.items ?? []" :loading="pending" :error="error ? 'Marka ürünleri alınamadı.' : null" />
    <PaginationBar
      v-if="data?.pagination"
      :page="data.pagination.page"
      :total-pages="data.pagination.totalPages"
      @update:page="onPage"
    />
  </div>
</template>
