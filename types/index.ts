export interface ApiError {
  code: string
  message: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: ApiError
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  items: T[]
  pagination: PaginationMeta
}

export interface Product {
  id: string
  sku: string
  slug: string
  name: string
  categorySlug: string
  categoryName: string
  brandSlug: string
  brandName: string
  price: number
  oldPrice: number | null
  discountPercent: number
  currency: 'TRY'
  stock: number
  inStock: boolean
  sizes: string[]
  color: string
  rating: number
  reviewCount: number
  isFeatured: boolean
  isNew: boolean
  isBestseller: boolean
  image: string
  images: string[]
  shortDescription: string
  description: string
  specs: Record<string, string>
  createdAt: string
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  image: string
  featured: boolean
  productCount?: number
}

export interface Brand {
  id: string
  slug: string
  name: string
  description: string
  country: string
  logo: string
  productCount?: number
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  ctaText: string
  ctaLink: string
  image: string
  badge: string
}

export interface Campaign {
  id: string
  slug: string
  title: string
  description: string
  discountRate: number
  couponCode: string
  validUntil: string
  categorySlug: string
  bannerImage: string
  active: boolean
}

export interface SearchSuggestion {
  id: string
  name: string
  categoryName: string
  price: number
  image: string
}

export type ProductSortOption = 'popular' | 'price_asc' | 'price_desc' | 'newest' | 'rating'

export interface ProductFilterParams {
  category?: string
  brand?: string
  size?: string
  minPrice?: number | ''
  maxPrice?: number | ''
  inStock?: boolean
  onSale?: boolean
  q?: string
  sort?: ProductSortOption
  page?: number
  limit?: number
}

export interface CartItem {
  productId: string
  sku: string
  name: string
  image: string
  price: number
  oldPrice: number | null
  size: string
  color: string
  quantity: number
  stock: number
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  phone: string
  createdAt: string
}

export interface Address {
  id: string
  userId: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  fullAddress: string
  postalCode: string
  isDefault: boolean
}

export type OrderStatus = 'hazirlaniyor' | 'kargoda' | 'teslim_edildi' | 'iptal'

export interface ShippingOption {
  id: string
  name: string
  carrier: string
  estimatedDays: string
  price: number
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  items: CartItem[]
  subtotal: number
  discountAmount: number
  shippingCost: number
  total: number
  couponCode: string | null
  shippingAddress: Address
  shippingOption: ShippingOption
  paymentMethod: 'kredi_karti' | 'havale'
  cardLast4?: string
  status: OrderStatus
  createdAt: string
}

export interface Review {
  id: string
  productId: string
  productName: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

export type ToastVariant = 'success' | 'error' | 'info' | 'warning'

export interface ToastMessage {
  id: string
  message: string
  variant: ToastVariant
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface CategoryProductsPayload {
  category: Category
  items: Product[]
  pagination: PaginationMeta
}

export interface BrandProductsPayload {
  brand: Brand
  items: Product[]
  pagination: PaginationMeta
}
