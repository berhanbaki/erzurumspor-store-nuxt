import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const authStore = useAuthStore()
  if (!authStore.initialized) {
    await authStore.initAuth()
  }
  if (!authStore.isAuthenticated) {
    return navigateTo({
      path: '/giris',
      query: { redirect: to.fullPath },
    })
  }
})
