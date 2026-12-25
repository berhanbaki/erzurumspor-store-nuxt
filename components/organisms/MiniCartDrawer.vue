<script setup lang="ts">
import { useCart } from '~/composables/useCart'
import { useUiStore } from '~/stores/ui'
import { formatPrice } from '~/utils/formatters'

const uiStore = useUiStore()
const cart = useCart()

const remainingForFreeShipping = computed(() =>
  Math.max(0, cart.freeShippingThreshold - cart.subtotal.value)
)

function goTo(path: string) {
  uiStore.closeMiniCart()
  void navigateTo(path)
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="uiStore.isMiniCartOpen"
      class="drawer-backdrop right"
      @click.self="uiStore.closeMiniCart()"
    >
      <div class="drawer-panel">
        <div class="drawer-head">
          <strong>Sepetim ({{ cart.itemCount.value }})</strong>
          <AppButton variant="ghost" size="sm" aria-label="Kapat" @click="uiStore.closeMiniCart()">
            <AppIcon name="close" :size="18" />
          </AppButton>
        </div>

        <div class="shipping-banner">
          <template v-if="remainingForFreeShipping > 0">
            Ücretsiz kargo için <strong>{{ formatPrice(remainingForFreeShipping) }}</strong> daha ekleyin!
          </template>
          <template v-else-if="cart.itemCount.value > 0">
            Tebrikler! <strong>Ücretsiz Kargo</strong> kazandınız.
          </template>
          <template v-else>
            1.500 TL üzeri tüm siparişlerde kargo ücretsizdir.
          </template>
        </div>

        <div class="drawer-body">
          <div v-if="cart.items.value.length === 0" class="empty-mini">
            <p class="text-muted">Sepetinizde henüz ürün bulunmuyor.</p>
            <AppButton variant="primary" @click="goTo('/kategori/mac-formalari')">
              Alışverişe Başla
            </AppButton>
          </div>
          <CartItemRow
            v-for="item in cart.items.value"
            :key="`${item.productId}-${item.size}`"
            :item="item"
            compact
            @update-quantity="cart.updateQuantity(item.productId, item.size, $event)"
            @remove="cart.removeItem(item.productId, item.size)"
          />
        </div>

        <div v-if="cart.items.value.length > 0" class="drawer-foot">
          <div class="flex justify-between mb-2">
            <span class="text-muted">Ara Toplam</span>
            <AppPrice :amount="cart.subtotal.value" size="md" />
          </div>
          <div class="flex gap-2">
            <AppButton variant="outline" block @click="goTo('/sepet')">Sepete Git</AppButton>
            <AppButton variant="primary" block @click="goTo('/odeme')">Ödemeye Geç</AppButton>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.drawer-head {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.shipping-banner {
  background: #eff6ff;
  color: var(--brand-primary-dark);
  font-size: 0.82rem;
  padding: 10px 20px;
  border-bottom: 1px solid #bfdbfe;
}
.drawer-body { padding: 12px 20px; overflow-y: auto; flex: 1; }
.empty-mini { text-align: center; padding: 48px 12px; }
.drawer-foot {
  padding: 16px 20px;
  border-top: 1px solid var(--border);
  background: var(--brand-bg);
}
</style>
