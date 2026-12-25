<script setup lang="ts">
import type { Brand, Category, ProductFilterParams } from '~/types'
import { useUiStore } from '~/stores/ui'

interface Props {
  filters: ProductFilterParams
  categories?: Category[]
  brands?: Brand[]
  hideCategories?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  categories: () => [],
  brands: () => [],
  hideCategories: false,
})

const emit = defineEmits<{
  apply: [filters: ProductFilterParams]
  reset: []
}>()

const uiStore = useUiStore()
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Standart']

const localFilters = reactive<ProductFilterParams>({
  category: props.filters.category || '',
  brand: props.filters.brand || '',
  size: props.filters.size || '',
  minPrice: props.filters.minPrice ?? '',
  maxPrice: props.filters.maxPrice ?? '',
  inStock: Boolean(props.filters.inStock),
  onSale: Boolean(props.filters.onSale),
})

watch(
  () => props.filters,
  (val) => {
    localFilters.category = val.category || ''
    localFilters.brand = val.brand || ''
    localFilters.size = val.size || ''
    localFilters.minPrice = val.minPrice ?? ''
    localFilters.maxPrice = val.maxPrice ?? ''
    localFilters.inStock = Boolean(val.inStock)
    localFilters.onSale = Boolean(val.onSale)
  },
  { deep: true }
)

function submitFilters() {
  emit('apply', { ...localFilters, page: 1 })
  uiStore.closeMobileFilter()
}

function resetAll() {
  localFilters.category = ''
  localFilters.brand = ''
  localFilters.size = ''
  localFilters.minPrice = ''
  localFilters.maxPrice = ''
  localFilters.inStock = false
  localFilters.onSale = false
  emit('reset')
  uiStore.closeMobileFilter()
}
</script>

<template>
  <aside class="filter-desktop card card-body">
    <div class="flex items-center justify-between mb-4">
      <strong class="filter-heading">Ürün Filtrele</strong>
      <AppButton variant="ghost" size="sm" @click="resetAll">Temizle</AppButton>
    </div>

    <div v-if="!hideCategories && categories.length > 0" class="filter-group">
      <h4>Kategori</h4>
      <select v-model="localFilters.category" class="filter-select">
        <option value="">Tümü</option>
        <option v-for="cat in categories" :key="cat.slug" :value="cat.slug">
          {{ cat.name }}
        </option>
      </select>
    </div>

    <div v-if="brands.length > 0" class="filter-group">
      <h4>Marka</h4>
      <select v-model="localFilters.brand" class="filter-select">
        <option value="">Tüm Markalar</option>
        <option v-for="br in brands" :key="br.slug" :value="br.slug">
          {{ br.name }}
        </option>
      </select>
    </div>

    <div class="filter-group">
      <h4>Fiyat Aralığı (TL)</h4>
      <div class="flex gap-2">
        <AppInput
          :model-value="String(localFilters.minPrice ?? '')"
          type="number"
          placeholder="Min"
          @update:model-value="localFilters.minPrice = $event ? Number($event) : ''"
        />
        <AppInput
          :model-value="String(localFilters.maxPrice ?? '')"
          type="number"
          placeholder="Max"
          @update:model-value="localFilters.maxPrice = $event ? Number($event) : ''"
        />
      </div>
    </div>

    <div class="filter-group">
      <h4>Beden</h4>
      <div class="flex flex-wrap gap-2">
        <AppTag
          v-for="sz in sizes"
          :key="sz"
          clickable
          :active="localFilters.size === sz"
          @click="localFilters.size = localFilters.size === sz ? '' : sz"
        >
          {{ sz }}
        </AppTag>
      </div>
    </div>

    <div class="filter-group flex-col gap-2">
      <AppCheckbox v-model="localFilters.inStock!" label="Sadece stokta olanlar" />
      <AppCheckbox v-model="localFilters.onSale!" label="Sadece indirimli ürünler" />
    </div>

    <AppButton variant="primary" block @click="submitFilters">Filtreleri Uygula</AppButton>
  </aside>

  <!-- Mobil Filtre Çekmecesi -->
  <Teleport to="body">
    <div
      v-if="uiStore.isMobileFilterOpen"
      class="drawer-backdrop left"
      @click.self="uiStore.closeMobileFilter()"
    >
      <div class="drawer-panel">
        <div class="drawer-head">
          <strong>Filtrele</strong>
          <AppButton variant="ghost" size="sm" @click="uiStore.closeMobileFilter()">
            <AppIcon name="close" :size="18" />
          </AppButton>
        </div>
        <div class="drawer-body">
          <div v-if="!hideCategories && categories.length > 0" class="filter-group">
            <h4>Kategori</h4>
            <select v-model="localFilters.category" class="filter-select">
              <option value="">Tümü</option>
              <option v-for="cat in categories" :key="cat.slug" :value="cat.slug">{{ cat.name }}</option>
            </select>
          </div>
          <div v-if="brands.length > 0" class="filter-group">
            <h4>Marka</h4>
            <select v-model="localFilters.brand" class="filter-select">
              <option value="">Tüm Markalar</option>
              <option v-for="br in brands" :key="br.slug" :value="br.slug">{{ br.name }}</option>
            </select>
          </div>
          <div class="filter-group">
            <h4>Fiyat Aralığı (TL)</h4>
            <div class="flex gap-2">
              <AppInput
                :model-value="String(localFilters.minPrice ?? '')"
                type="number"
                placeholder="Min"
                @update:model-value="localFilters.minPrice = $event ? Number($event) : ''"
              />
              <AppInput
                :model-value="String(localFilters.maxPrice ?? '')"
                type="number"
                placeholder="Max"
                @update:model-value="localFilters.maxPrice = $event ? Number($event) : ''"
              />
            </div>
          </div>
          <div class="filter-group flex-col gap-2">
            <AppCheckbox v-model="localFilters.inStock!" label="Sadece stokta olanlar" />
            <AppCheckbox v-model="localFilters.onSale!" label="Sadece indirimli ürünler" />
          </div>
        </div>
        <div class="drawer-foot">
          <AppButton variant="outline" @click="resetAll">Temizle</AppButton>
          <AppButton variant="primary" block @click="submitFilters">Uygula</AppButton>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.filter-heading { font-size: 1.05rem; color: var(--brand-navy); }
.filter-group { margin-bottom: 18px; display: flex; flex-direction: column; gap: 8px; }
.filter-group h4 { margin: 0; font-size: 0.88rem; color: var(--brand-navy); }
.filter-select {
  width: 100%;
  padding: 9px 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: #fff;
}
.drawer-head {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.drawer-body { padding: 20px; overflow-y: auto; flex: 1; }
.drawer-foot {
  padding: 14px 20px;
  border-top: 1px solid var(--border);
  display: flex;
  gap: 10px;
}

@media (max-width: 1024px) {
  .filter-desktop { display: none; }
}
</style>
