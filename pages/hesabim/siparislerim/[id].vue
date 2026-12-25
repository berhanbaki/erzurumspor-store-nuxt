<script setup lang="ts">
import type { Order } from '~/types'
import { useOrders } from '~/composables/useOrders'
import { formatDateTR, formatPrice, getOrderStatusLabel } from '~/utils/formatters'

useSeoMeta({ title: 'Sipariş Detayı' })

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
  <div class="card card-body">
    <NuxtLink to="/hesabim/siparislerim" class="text-sm text-primary font-bold">← Siparişlerime Dön</NuxtLink>
    <AppSpinner v-if="loading" />
    <AppAlert v-else-if="!order" variant="danger" class="mt-4">Sipariş bulunamadı.</AppAlert>
    <template v-else>
      <div class="flex justify-between items-center flex-wrap gap-2 mt-4">
        <h1 class="section-title">Sipariş {{ order.orderNumber }}</h1>
        <AppBadge variant="success">{{ getOrderStatusLabel(order.status) }}</AppBadge>
      </div>
      <p class="text-sm text-muted">Tarih: {{ formatDateTR(order.createdAt) }} • Kargo: {{ order.shippingOption.name }}</p>
      <AppDivider />
      <div v-for="item in order.items" :key="`${item.productId}-${item.size}`" class="flex justify-between mb-2">
        <span>{{ item.name }} ({{ item.size }}) × {{ item.quantity }}</span>
        <strong>{{ formatPrice(item.price * item.quantity) }}</strong>
      </div>
      <AppDivider />
      <div class="flex justify-between font-bold">
        <span>Toplam Tutar</span>
        <AppPrice :amount="order.total" size="lg" />
      </div>
      <AppDivider />
      <h3 style="margin: 0 0 6px;">Teslimat Adresi</h3>
      <p class="text-sm text-muted">
        {{ order.shippingAddress.fullName }} — {{ order.shippingAddress.fullAddress }},
        {{ order.shippingAddress.district }} / {{ order.shippingAddress.city }}
      </p>
    </template>
  </div>
</template>
