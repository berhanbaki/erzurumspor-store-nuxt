<script setup lang="ts">
import type { ProductFilterParams, ProductSortOption } from '~/types'
import { useCatalogStore } from '~/stores/catalog'
import { useProducts } from '~/composables/useProducts'
import { useUiStore } from '~/stores/ui'

const route = useRoute()
const catalogStore = useCatalogStore()
const uiStore = useUiStore()
const { fetchProducts } = useProducts()

const filters = reactive<ProductFilterParams>({
  q: String(route.query.q || ''),
  category: String(route.query.category || ''),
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

watch(
  () => route.query.q,
  (val) => {
    filters.q = String(val || '')
    filters.page = 1
    void refresh()
  }
)

const { data, pending, error, refresh } = await useAsyncData(
  () => `search-${JSON.stringify(filters)}`,
  () => fetchProducts({ ...filters })
)

useSeoMeta({
  title: () => (filters.q ? `"${filters.q}" Arama Sonuçları` : 'Tüm Ürünler & Arama'),
  description: 'Dadaş Store ürün kataloğunda arama, filtreleme ve sıralama yapın.',
})

const sortOptions = [
  { label: 'Popülerliğe Göre', value: 'popular' },
  { label: 'Fiyat: Artan', value: 'price_asc' },
  { label: 'Fiyat: Azalan', value: 'price_desc' },
  { label: 'En Yeniler', value: 'newest' },
  { label: 'En Yüksek Puan', value: 'rating' },
]

function onApply(next: ProductFilterParams) {
  Object.assign(filters, next, { page: 1 })
  void refresh()
}

function onReset() {
  filters.category = ''
  filters.brand = ''
  filters.size = ''
  filters.minPrice = ''
  filters.maxPrice = ''
  filters.inStock = false
  filters.onSale = false
  filters.q = ''
  filters.page = 1
  void refresh()
}

function onSort(val: string) {
  filters.sort = val as ProductSortOption
  filters.page = 1
  void refresh()
}

function onPage(p: number) {
  filters.page = p
  void refresh()
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="container section">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Arama & Katalog' }]" />

    <div class="section-header">
      <div>
        <h1 class="section-title">
          {{ filters.q ? `"${filters.q}" için Arama Sonuçları` : 'Tüm Ürünler' }}
        </h1>
        <p class="section-subtitle">{{ data?.pagination.total ?? 0 }} ürün listeleniyor</p>
      </div>
      <div class="flex items-center gap-2">
        <AppButton variant="outline" size="sm" class="mobile-filter-trigger" @click="uiStore.openMobileFilter()">
          <AppIcon name="filter" :size="15" /> Filtrele
        </AppButton>
        <AppSelect :model-value="filters.sort || 'popular'" :options="sortOptions" @update:model-value="onSort" />
      </div>
    </div>

    <div class="catalog-layout">
      <FilterSidebar
        :filters="filters"
        :categories="catalogStore.categories"
        :brands="catalogStore.brands"
        @apply="onApply"
        @reset="onReset"
      />
      <div>
        <ProductGrid
          :products="data?.items ?? []"
          :loading="pending"
          :error="error ? 'Arama sonuçları alınamadı.' : null"
        />
        <PaginationBar
          v-if="data?.pagination"
          :page="data.pagination.page"
          :total-pages="data.pagination.totalPages"
          @update:page="onPage"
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
