<script setup lang="ts">
import { useCart } from '~/composables/useCart'
import { formatPrice } from '~/utils/formatters'

interface Props {
  customShippingCost?: number | null
  showCoupon?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  customShippingCost: null,
  showCoupon: true,
})

const cart = useCart()
const couponInput = ref('')

const shippingFee = computed(() =>
  props.customShippingCost !== null ? props.customShippingCost : cart.standardShippingCost.value
)

const grandTotal = computed(() =>
  Math.max(0, cart.subtotal.value - cart.discountAmount.value + shippingFee.value)
)

function applyCode() {
  if (!couponInput.value.trim()) return
  if (cart.applyCouponWithToast(couponInput.value)) {
    couponInput.value = ''
  }
}
</script>

<template>
  <aside class="card card-body">
    <h3 style="margin: 0 0 16px; color: var(--brand-navy);">Sipariş Özeti</h3>

    <div class="summary-line">
      <span class="text-muted">Ürünler ({{ cart.itemCount.value }} adet)</span>
      <strong>{{ formatPrice(cart.subtotal.value) }}</strong>
    </div>

    <div v-if="cart.discountAmount.value > 0" class="summary-line text-success">
      <span>İndirim ({{ cart.couponCode.value }})</span>
      <strong>-{{ formatPrice(cart.discountAmount.value) }}</strong>
    </div>

    <div class="summary-line">
      <span class="text-muted">Kargo</span>
      <strong :class="{ 'text-success': shippingFee === 0 }">
        {{ shippingFee === 0 ? 'Ücretsiz' : formatPrice(shippingFee) }}
      </strong>
    </div>

    <AppDivider />

    <div class="summary-line total-line">
      <span>Genel Toplam</span>
      <AppPrice :amount="grandTotal" size="lg" />
    </div>

    <div v-if="showCoupon" class="mt-4">
      <div v-if="cart.couponCode.value" class="flex items-center justify-between coupon-active">
        <span>Kupon: <strong>{{ cart.couponCode.value }}</strong> (%{{ cart.discountRate.value }})</span>
        <AppButton variant="ghost" size="sm" @click="cart.removeCoupon()">Kaldır</AppButton>
      </div>
      <form v-else class="flex gap-2" @submit.prevent="applyCode">
        <AppInput v-model="couponInput" placeholder="Kupon kodu (ör. DADAS10)" />
        <AppButton type="submit" variant="outline">Uygula</AppButton>
      </form>
    </div>

    <div class="mt-4">
      <slot />
    </div>
  </aside>
</template>

<style scoped>
.summary-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-size: 0.94rem;
}
.total-line { font-weight: 800; font-size: 1.05rem; color: var(--brand-navy); }
.coupon-active {
  padding: 8px 12px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
  color: #065f46;
}
</style>
