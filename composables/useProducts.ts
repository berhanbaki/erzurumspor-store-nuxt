import type {
  ApiResponse,
  BrandProductsPayload,
  CategoryProductsPayload,
  PaginatedResponse,
  Product,
  ProductFilterParams,
  SearchSuggestion,
} from '~/types'

export function useProducts() {
  const apiBase = useRuntimeConfig().public.apiBase

  function buildQuery(params: ProductFilterParams): Record<string, string | number | boolean> {
    const q: Record<string, string | number | boolean> = {}
    if (params.category) q.category = params.category
    if (params.brand) q.brand = params.brand
    if (params.size) q.size = params.size
    if (params.minPrice !== undefined && params.minPrice !== '') q.minPrice = params.minPrice
    if (params.maxPrice !== undefined && params.maxPrice !== '') q.maxPrice = params.maxPrice
    if (params.inStock) q.inStock = true
    if (params.onSale) q.onSale = true
    if (params.q) q.q = params.q
    if (params.sort) q.sort = params.sort
    if (params.page) q.page = params.page
    if (params.limit) q.limit = params.limit
    return q
  }

  async function fetchProducts(params: ProductFilterParams = {}): Promise<PaginatedResponse<Product>> {
    const res = await $fetch<ApiResponse<PaginatedResponse<Product>>>(`${apiBase}/products`, {
      query: buildQuery(params),
    })
    return (
      res.data ?? {
        items: [],
        pagination: { page: 1, limit: 12, total: 0, totalPages: 1 },
      }
    )
  }

  async function fetchCategoryProducts(
    slug: string,
    params: ProductFilterParams = {}
  ): Promise<CategoryProductsPayload | null> {
    const res = await $fetch<ApiResponse<CategoryProductsPayload>>(`${apiBase}/categories/${slug}`, {
      query: buildQuery(params),
    })
    return res.data ?? null
  }

  async function fetchBrandProducts(
    slug: string,
    params: ProductFilterParams = {}
  ): Promise<BrandProductsPayload | null> {
    const res = await $fetch<ApiResponse<BrandProductsPayload>>(`${apiBase}/brands/${slug}`, {
      query: buildQuery(params),
    })
    return res.data ?? null
  }

  async function fetchProductById(id: string): Promise<Product | null> {
    const res = await $fetch<ApiResponse<Product>>(`${apiBase}/products/${id}`)
    return res.data ?? null
  }

  async function fetchRelatedProducts(id: string): Promise<Product[]> {
    const res = await $fetch<ApiResponse<Product[]>>(`${apiBase}/products/${id}/related`)
    return res.data ?? []
  }

  async function fetchSuggestions(q: string): Promise<SearchSuggestion[]> {
    if (q.trim().length < 2) return []
    const res = await $fetch<ApiResponse<SearchSuggestion[]>>(`${apiBase}/search/suggestions`, {
      query: { q },
    })
    return res.data ?? []
  }

  return {
    fetchProducts,
    fetchCategoryProducts,
    fetchBrandProducts,
    fetchProductById,
    fetchRelatedProducts,
    fetchSuggestions,
  }
}
