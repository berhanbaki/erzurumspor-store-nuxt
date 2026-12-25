<script setup lang="ts">
import type { ProductFilterParams, ProductSortOption } from '~/types'
import { useCatalogStore } from '~/stores/catalog'
import { useUiStore } from '~/stores/ui'
import { useProducts } from '~/composables/useProducts'

const route = useRoute()
const catalogStore = useCatalogStore()
const uiStore = useUiStore()
const { fetchCategoryProducts } = useProducts()

const slug = computed(() => String(route.params.slug || ''))

const filters = reactive<ProductFilterParams>({
  brand: String(route.query.brand || ''),
  size: String(route.query.size || ''),
  minPrice: route.query.minPrice ? Number(route.query.minPrice) : '',
  maxPrice: route.query.maxPrice ? Number(route.query.maxPrice) : '',
  inStock: route.query.inStock === 'true',
  onSale: route.query.onSale === 'true',
  sort: (route.query.sort as ProductSortOption) || 'popular',
  page: Number(route.query.page) || 1,
  limit: 12,
})

const sortOptions = [
  { label: 'Popülerliğe Göre', value: 'popular' },
  { label: 'Fiyat: Artan', value: 'price_asc' },
  { label: 'Fiyat: Azalan', value: 'price_desc' },
  { label: 'En Yeniler', value: 'newest' },
  { label: 'En Yüksek Puan', value: 'rating' },
]

const { data, pending, error, refresh } = await useAsyncData(
  () => `category-${slug.value}-${JSON.stringify(filters)}`,
  () => fetchCategoryProducts(slug.value, { ...filters }),
  { watch: [slug] }
)

if (!pending.value && !data.value && !error.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kategori bulunamadı' })
}

useSeoMeta({
  title: () => data.value?.category.name || 'Kategori',
  description: () => data.value?.category.description || 'Dadaş Store kategori ürünleri.',
  ogTitle: () => `${data.value?.category.name || 'Kategori'} | Dadaş Store`,
})

function onApplyFilters(next: ProductFilterParams) {
  Object.assign(filters, next, { page: 1 })
  void refresh()
}

function onResetFilters() {
  filters.brand = ''
  filters.size = ''
  filters.minPrice = ''
  filters.maxPrice = ''
  filters.inStock = false
  filters.onSale = false
  filters.page = 1
  void refresh()
}

function onSortChange(val: string) {
  filters.sort = val as ProductSortOption
  filters.page = 1
  void refresh()
}

function onPageChange(p: number) {
  filters.page = p
  void refresh()
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="container section">
    <BreadcrumbNav
      :items="[
        { label: 'Ana Sayfa', to: '/' },
        { label: data?.category.name || slug },
      ]"
    />

    <div class="section-header">
      <div>
        <h1 class="section-title">{{ data?.category.name || 'Kategori' }}</h1>
        <p class="section-subtitle">
          {{ data?.category.description }} • Toplam {{ data?.pagination.total ?? 0 }} ürün
        </p>
      </div>
      <div class="flex items-center gap-2">
        <AppButton variant="outline" size="sm" class="mobile-filter-trigger" @click="uiStore.openMobileFilter()">
          <AppIcon name="filter" :size="15" /> Filtrele
        </AppButton>
        <AppSelect
          :model-value="filters.sort || 'popular'"
          :options="sortOptions"
          @update:model-value="onSortChange"
        />
      </div>
    </div>

    <div class="catalog-layout">
      <FilterSidebar
        :filters="filters"
        :brands="catalogStore.brands"
        hide-categories
        @apply="onApplyFilters"
        @reset="onResetFilters"
      />

      <div>
        <ProductGrid
          :products="data?.items ?? []"
          :loading="pending"
          :error="error ? 'Kategori ürünleri alınamadı.' : null"
        />
        <PaginationBar
          v-if="data?.pagination"
          :page="data.pagination.page"
          :total-pages="data.pagination.totalPages"
          @update:page="onPageChange"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.mobile-filter-trigger { display: none; }
@media (max-width: 1024px) {
  .mobile-filter-trigger { display: inline-flex; }
}
</style>
