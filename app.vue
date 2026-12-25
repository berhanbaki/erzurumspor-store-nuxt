<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'

const authStore = useAuthStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()

onMounted(async () => {
  cartStore.loadFromLocal()
  favoritesStore.loadFromLocal()
  await authStore.initAuth()
  if (authStore.isAuthenticated) {
    await Promise.all([cartStore.loadFromFirestore(), favoritesStore.loadFromFirestore()])
  }
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
