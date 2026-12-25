<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { useCart } from '~/composables/useCart'
import { useUiStore } from '~/stores/ui'

useSeoMeta({ title: 'Sepetim' })

const cart = useCart()
const auth = useAuth()
const uiStore = useUiStore()

function proceedToCheckout() {
  if (!auth.isAuthenticated.value) {
    uiStore.openAuthModal('login')
    return
  }
  void navigateTo('/odeme')
}
</script>

<template>
  <div class="container section">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sepetim' }]" />
    <h1 class="section-title mb-4">Alışveriş Sepetim ({{ cart.itemCount.value }} Ürün)</h1>

    <EmptyState
      v-if="cart.items.value.length === 0"
      title="Sepetiniz şu an boş"
      description="Yeni sezon formalar, sweatshirtler ve taraftar aksesuarlarını keşfetmeye başlayın."
      action-text="Maç Formalarına Git"
      action-to="/kategori/mac-formalari"
    />

    <div v-else class="checkout-layout">
      <div class="card card-body">
        <CartItemRow
          v-for="item in cart.items.value"
          :key="`${item.productId}-${item.size}`"
          :item="item"
          @update-quantity="cart.updateQuantity(item.productId, item.size, $event)"
          @remove="cart.removeItem(item.productId, item.size)"
        />
        <div class="flex justify-between items-center mt-4">
          <NuxtLink to="/arama">
            <AppButton variant="outline" size="sm">← Alışverişe Devam Et</AppButton>
          </NuxtLink>
          <AppButton variant="ghost" size="sm" @click="cart.clearCart()">Sepeti Temizle</AppButton>
        </div>
      </div>

      <CheckoutSummary>
        <AppButton variant="primary" size="lg" block @click="proceedToCheckout">
          Ödeme Adımına Geç →
        </AppButton>
      </CheckoutSummary>
    </div>
  </div>
</template>
