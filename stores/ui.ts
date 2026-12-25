import { defineStore } from 'pinia'
import type { Address, Product, ToastMessage, ToastVariant } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const isMiniCartOpen = ref(false)
  const isMobileMenuOpen = ref(false)
  const isMobileFilterOpen = ref(false)
  const isAuthModalOpen = ref(false)
  const authModalTab = ref<'login' | 'register'>('login')
  const quickViewProduct = ref<Product | null>(null)
  const isAddressModalOpen = ref(false)
  const editingAddress = ref<Address | null>(null)
  const toasts = ref<ToastMessage[]>([])

  function openMiniCart() {
    isMiniCartOpen.value = true
  }

  function closeMiniCart() {
    isMiniCartOpen.value = false
  }

  function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  function closeMobileMenu() {
    isMobileMenuOpen.value = false
  }

  function openMobileFilter() {
    isMobileFilterOpen.value = true
  }

  function closeMobileFilter() {
    isMobileFilterOpen.value = false
  }

  function openAuthModal(tab: 'login' | 'register' = 'login') {
    authModalTab.value = tab
    isAuthModalOpen.value = true
  }

  function closeAuthModal() {
    isAuthModalOpen.value = false
  }

  function openQuickView(product: Product) {
    quickViewProduct.value = product
  }

  function closeQuickView() {
    quickViewProduct.value = null
  }

  function openAddressModal(address: Address | null = null) {
    editingAddress.value = address
    isAddressModalOpen.value = true
  }

  function closeAddressModal() {
    editingAddress.value = null
    isAddressModalOpen.value = false
  }

  function showToast(message: string, variant: ToastVariant = 'info') {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    toasts.value.push({ id, message, variant })
    if (import.meta.client) {
      setTimeout(() => {
        dismissToast(id)
      }, 3600)
    }
  }

  function dismissToast(id: string) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return {
    isMiniCartOpen,
    isMobileMenuOpen,
    isMobileFilterOpen,
    isAuthModalOpen,
    authModalTab,
    quickViewProduct,
    isAddressModalOpen,
    editingAddress,
    toasts,
    openMiniCart,
    closeMiniCart,
    toggleMobileMenu,
    closeMobileMenu,
    openMobileFilter,
    closeMobileFilter,
    openAuthModal,
    closeAuthModal,
    openQuickView,
    closeQuickView,
    openAddressModal,
    closeAddressModal,
    showToast,
    dismissToast,
  }
})
