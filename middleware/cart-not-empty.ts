import { useCartStore } from '~/stores/cart'

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cartStore = useCartStore()
  cartStore.loadFromLocal()
  if (cartStore.items.length === 0) {
    return navigateTo('/sepet')
  }
})
