import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { useAuthStore } from '~/stores/auth'

const LOCAL_FAV_KEY = 'erzstore_favorites_v1'

export const useFavoritesStore = defineStore('favorites', () => {
  const productIds = ref<string[]>([])

  const count = computed(() => productIds.value.length)

  function isFavorite(productId: string): boolean {
    return productIds.value.includes(productId)
  }

  function loadFromLocal() {
    if (import.meta.server) return
    const raw = localStorage.getItem(LOCAL_FAV_KEY)
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as string[]
      productIds.value = Array.isArray(parsed) ? parsed : []
    } catch {
      localStorage.removeItem(LOCAL_FAV_KEY)
    }
  }

  async function syncWithStorage() {
    if (import.meta.server) return
    localStorage.setItem(LOCAL_FAV_KEY, JSON.stringify(productIds.value))
    const authStore = useAuthStore()
    const fb = useNuxtApp().$firebase
    if (fb?.enabled && fb.db && authStore.user) {
      try {
        await setDoc(doc(fb.db, 'favorites', authStore.user.uid), {
          productIds: productIds.value,
          updatedAt: new Date().toISOString(),
        })
      } catch (err) {
        console.warn('[FavoritesStore] Firestore sync hatası:', err)
      }
    }
  }

  async function loadFromFirestore() {
    if (import.meta.server) return
    const authStore = useAuthStore()
    const fb = useNuxtApp().$firebase
    if (fb?.enabled && fb.db && authStore.user) {
      const snap = await getDoc(doc(fb.db, 'favorites', authStore.user.uid))
      if (snap.exists()) {
        const data = snap.data()
        if (Array.isArray(data.productIds)) {
          productIds.value = data.productIds as string[]
        }
      }
    }
  }

  function toggleFavorite(productId: string): boolean {
    if (productIds.value.includes(productId)) {
      productIds.value = productIds.value.filter((id) => id !== productId)
      void syncWithStorage()
      return false
    }
    productIds.value.push(productId)
    void syncWithStorage()
    return true
  }

  return {
    productIds,
    count,
    isFavorite,
    loadFromLocal,
    loadFromFirestore,
    toggleFavorite,
  }
})
