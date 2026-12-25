<script setup lang="ts">
import type { Order } from '~/types'
import { useOrders } from '~/composables/useOrders'
import { formatDateTR, formatPrice, getOrderStatusLabel } from '~/utils/formatters'

useSeoMeta({ title: 'Sipariş Onayı' })

const route = useRoute()
const { fetchOrderById } = useOrders()
const order = ref<Order | null>(null)
const loading = ref(true)

onMounted(async () => {
  order.value = await fetchOrderById(String(route.params.id || ''))
  loading.value = false
})
</script>

<template>
  <div class="container section">
    <AppSpinner v-if="loading" label="Sipariş özeti hazırlanıyor..." />

    <EmptyState
      v-else-if="!order"
      title="Sipariş kaydı bulunamadı"
      description="Sipariş geçmişinizi Hesabım > Siparişlerim sayfasından kontrol edebilirsiniz."
      action-text="Siparişlerime Git"
      action-to="/hesabim/siparislerim"
    />

    <div v-else class="card card-body" style="max-width: 780px; margin: 0 auto;">
      <div class="text-center mb-4">
        <AppBadge variant="success">Siparişiniz Alındı</AppBadge>
        <h1 style="margin: 12px 0 6px; color: var(--brand-navy);">Teşekkürler! Siparişiniz Oluşturuldu</h1>
        <p class="text-muted">Sipariş Numaranız: <strong>{{ order.orderNumber }}</strong> • {{ formatDateTR(order.createdAt) }}</p>
      </div>

      <AppDivider />

      <div class="grid-2 mb-4">
        <div>
          <h4>Teslimat Adresi</h4>
          <p class="text-sm">{{ order.shippingAddress.fullName }} ({{ order.shippingAddress.phone }})</p>
          <p class="text-sm text-muted">{{ order.shippingAddress.fullAddress }}</p>
          <p class="text-sm text-muted">{{ order.shippingAddress.district }} / {{ order.shippingAddress.city }}</p>
        </div>
        <div>
          <h4>Kargo & Ödeme</h4>
          <p class="text-sm"><strong>Kargo:</strong> {{ order.shippingOption.name }}</p>
          <p class="text-sm"><strong>Durum:</strong> {{ getOrderStatusLabel(order.status) }}</p>
          <p class="text-sm">
            <strong>Ödeme:</strong>
            {{ order.paymentMethod === 'kredi_karti' ? `Kredi Kartı (**** ${order.cardLast4})` : 'Havale / EFT' }}
          </p>
        </div>
      </div>

      <h4>Sipariş Kalemleri</h4>
      <div v-for="item in order.items" :key="`${item.productId}-${item.size}`" class="flex justify-between py-row">
        <span>{{ item.name }} ({{ item.size }}) × {{ item.quantity }}</span>
        <strong>{{ formatPrice(item.price * item.quantity) }}</strong>
      </div>

      <AppDivider />
      <div class="flex justify-between font-bold">
        <span>Ödenen Toplam</span>
        <AppPrice :amount="order.total" size="lg" />
      </div>

      <div class="flex gap-3 mt-6">
        <NuxtLink to="/hesabim/siparislerim">
          <AppButton variant="primary">Siparişlerimi Görüntüle</AppButton>
        </NuxtLink>
        <NuxtLink to="/">
          <AppButton variant="outline">Alışverişe Devam Et</AppButton>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.text-center { text-align: center; }
.py-row { padding: 8px 0; border-bottom: 1px solid var(--surface-muted); font-size: 0.92rem; }
</style>
