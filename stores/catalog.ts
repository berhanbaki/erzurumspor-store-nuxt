import { defineStore } from 'pinia'
import type { ApiResponse, Banner, Brand, Campaign, Category } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const banners = ref<Banner[]>([])
  const campaigns = ref<Campaign[]>([])
  const loaded = ref(false)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchInitialCatalog() {
    if (loaded.value || loading.value) return
    const apiBase = useRuntimeConfig().public.apiBase
    loading.value = true
    error.value = null
    try {
      const [catRes, brandRes, bannerRes, cmpRes] = await Promise.all([
        $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`),
        $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`),
        $fetch<ApiResponse<Banner[]>>(`${apiBase}/banners`),
        $fetch<ApiResponse<Campaign[]>>(`${apiBase}/campaigns`),
      ])
      categories.value = catRes.data ?? []
      brands.value = brandRes.data ?? []
      banners.value = bannerRes.data ?? []
      campaigns.value = cmpRes.data ?? []
      loaded.value = true
    } catch (err) {
      error.value = 'Katalog verileri yüklenemedi. Express API sunucusunun (port 3001) çalıştığından emin olun.'
      console.error('[CatalogStore]', err)
    } finally {
      loading.value = false
    }
  }

  const featuredCategories = computed(() => categories.value.filter((c) => c.featured))

  return {
    categories,
    brands,
    banners,
    campaigns,
    featuredCategories,
    loaded,
    loading,
    error,
    fetchInitialCatalog,
  }
})
