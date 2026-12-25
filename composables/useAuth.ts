import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import { useToast } from '~/composables/useToast'

export function useAuth() {
  const authStore = useAuthStore()
  const cartStore = useCartStore()
  const favStore = useFavoritesStore()
  const toast = useToast()

  async function loginWithFeedback(email: string, password: string): Promise<boolean> {
    const ok = await authStore.login(email, password)
    if (ok) {
      await Promise.all([cartStore.loadFromFirestore(), favStore.loadFromFirestore()])
      toast.success(`Hoş geldiniz, ${authStore.user?.displayName ?? 'Üye'}!`)
    } else if (authStore.error) {
      toast.error(authStore.error)
    }
    return ok
  }

  async function registerWithFeedback(payload: {
    displayName: string
    email: string
    password: string
    phone: string
  }): Promise<boolean> {
    const ok = await authStore.register(payload)
    if (ok) {
      toast.success('Hesabınız başarıyla oluşturuldu!')
    } else if (authStore.error) {
      toast.error(authStore.error)
    }
    return ok
  }

  async function logoutWithFeedback() {
    await authStore.logout()
    toast.info('Oturumunuz kapatıldı.')
    await navigateTo('/')
  }

  return {
    user: computed(() => authStore.user),
    addresses: computed(() => authStore.addresses),
    isAuthenticated: computed(() => authStore.isAuthenticated),
    loading: computed(() => authStore.loading),
    error: computed(() => authStore.error),
    loginWithFeedback,
    registerWithFeedback,
    logoutWithFeedback,
    resetPassword: authStore.resetPassword,
    updateUserProfile: authStore.updateUserProfile,
    saveAddress: authStore.saveAddress,
    deleteAddress: authStore.deleteAddress,
  }
}
