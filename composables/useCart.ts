import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'
import { useToast } from '~/composables/useToast'
import type { Product } from '~/types'

export function useCart() {
  const cartStore = useCartStore()
  const uiStore = useUiStore()
  const toast = useToast()

  function addToCart(product: Product, size?: string, quantity = 1, openDrawer = true) {
    if (!product.inStock) {
      toast.warning('Bu ürün şu an stokta bulunmamaktadır.')
      return
    }
    cartStore.addItem(product, size ?? product.sizes[0] ?? 'Standart', quantity)
    toast.success(`${product.name} sepete eklendi.`)
    if (openDrawer) {
      uiStore.openMiniCart()
    }
  }

  function applyCouponWithToast(code: string): boolean {
    const res = cartStore.applyCoupon(code)
    if (res.ok) {
      toast.success(res.message)
    } else {
      toast.error(res.message)
    }
    return res.ok
  }

  return {
    items: computed(() => cartStore.items),
    itemCount: computed(() => cartStore.itemCount),
    subtotal: computed(() => cartStore.subtotal),
    discountAmount: computed(() => cartStore.discountAmount),
    couponCode: computed(() => cartStore.couponCode),
    discountRate: computed(() => cartStore.discountRate),
    standardShippingCost: computed(() => cartStore.standardShippingCost),
    freeShippingThreshold: cartStore.freeShippingThreshold,
    total: computed(() => cartStore.total),
    addToCart,
    updateQuantity: cartStore.updateQuantity,
    removeItem: cartStore.removeItem,
    applyCouponWithToast,
    removeCoupon: cartStore.removeCoupon,
    clearCart: cartStore.clearCart,
  }
}
