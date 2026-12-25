import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { CartItem, Product } from '~/types'
import { useAuthStore } from '~/stores/auth'

const LOCAL_CART_KEY = 'erzstore_cart_v1'
const COUPONS: Record<string, number> = {
  DADAS10: 10,
  KIS25: 25,
  COCUK20: 20,
  TRIBUN15: 15,
  SWEAT15: 15,
  ERZ25: 12,
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const couponCode = ref<string | null>(null)
  const discountRate = ref<number>(0)

  const itemCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0))
  const discountAmount = computed(() => Math.round((subtotal.value * discountRate.value) / 100))
  const freeShippingThreshold = 1500
  const standardShippingCost = computed(() => (subtotal.value >= freeShippingThreshold || subtotal.value === 0 ? 0 : 79.9))
  const total = computed(() => Math.max(0, subtotal.value - discountAmount.value + standardShippingCost.value))

  function loadFromLocal() {
    if (import.meta.server) return
    const raw = localStorage.getItem(LOCAL_CART_KEY)
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as { items: CartItem[]; couponCode: string | null; discountRate: number }
      items.value = parsed.items ?? []
      couponCode.value = parsed.couponCode ?? null
      discountRate.value = parsed.discountRate ?? 0
    } catch {
      localStorage.removeItem(LOCAL_CART_KEY)
    }
  }

  async function syncWithStorage() {
    if (import.meta.server) return
    localStorage.setItem(
      LOCAL_CART_KEY,
      JSON.stringify({
        items: items.value,
        couponCode: couponCode.value,
        discountRate: discountRate.value,
      })
    )

    const authStore = useAuthStore()
    const fb = useNuxtApp().$firebase
    if (fb?.enabled && fb.db && authStore.user) {
      try {
        await setDoc(doc(fb.db, 'carts', authStore.user.uid), {
          items: items.value,
          couponCode: couponCode.value,
          discountRate: discountRate.value,
          updatedAt: new Date().toISOString(),
        })
      } catch (err) {
        console.warn('[CartStore] Firestore senkronizasyon hatası:', err)
      }
    }
  }

  async function loadFromFirestore() {
    if (import.meta.server) return
    const authStore = useAuthStore()
    const fb = useNuxtApp().$firebase
    if (fb?.enabled && fb.db && authStore.user) {
      const snap = await getDoc(doc(fb.db, 'carts', authStore.user.uid))
      if (snap.exists()) {
        const data = snap.data()
        if (Array.isArray(data.items) && data.items.length > 0) {
          items.value = data.items as CartItem[]
          couponCode.value = (data.couponCode as string | null) ?? null
          discountRate.value = Number(data.discountRate ?? 0)
        }
      }
    }
  }

  function addItem(product: Product, size: string, quantity = 1) {
    const chosenSize = size || product.sizes[0] || 'Standart'
    const existing = items.value.find((i) => i.productId === product.id && i.size === chosenSize)
    if (existing) {
      existing.quantity = Math.min(existing.stock, existing.quantity + quantity)
    } else {
      items.value.push({
        productId: product.id,
        sku: product.sku,
        name: product.name,
        image: product.image,
        price: product.price,
        oldPrice: product.oldPrice,
        size: chosenSize,
        color: product.color,
        quantity: Math.min(Math.max(1, product.stock), quantity),
        stock: Math.max(1, product.stock),
      })
    }
    void syncWithStorage()
  }

  function updateQuantity(productId: string, size: string, quantity: number) {
    const idx = items.value.findIndex((i) => i.productId === productId && i.size === size)
    if (idx === -1) return
    if (quantity <= 0) {
      items.value.splice(idx, 1)
    } else {
      items.value[idx].quantity = Math.min(items.value[idx].stock, quantity)
    }
    void syncWithStorage()
  }

  function removeItem(productId: string, size: string) {
    items.value = items.value.filter((i) => !(i.productId === productId && i.size === size))
    void syncWithStorage()
  }

  function applyCoupon(code: string): { ok: boolean; message: string } {
    const normalized = code.trim().toUpperCase()
    const rate = COUPONS[normalized]
    if (!rate) {
      return { ok: false, message: 'Geçersiz kupon kodu. Örnek: DADAS10, KIS25' }
    }
    couponCode.value = normalized
    discountRate.value = rate
    void syncWithStorage()
    return { ok: true, message: `${normalized} kuponu uygulandı (%${rate} indirim).` }
  }

  function removeCoupon() {
    couponCode.value = null
    discountRate.value = 0
    void syncWithStorage()
  }

  function clearCart() {
    items.value = []
    couponCode.value = null
    discountRate.value = 0
    void syncWithStorage()
  }

  return {
    items,
    couponCode,
    discountRate,
    itemCount,
    subtotal,
    discountAmount,
    freeShippingThreshold,
    standardShippingCost,
    total,
    loadFromLocal,
    loadFromFirestore,
    addItem,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    clearCart,
  }
})
