<script setup lang="ts">
import type { Order } from '~/types'
import { useOrders } from '~/composables/useOrders'
import { formatDateTR, formatPrice, getOrderStatusLabel } from '~/utils/formatters'

useSeoMeta({ title: 'Siparişlerim' })

const { fetchMyOrders } = useOrders()
const orders = ref<Order[]>([])
const loading = ref(true)

onMounted(async () => {
  orders.value = await fetchMyOrders()
  loading.value = false
})
</script>

<template>
  <div class="card card-body">
    <h1 class="section-title mb-4">Siparişlerim</h1>
    <AppSpinner v-if="loading" />
    <EmptyState
      v-else-if="orders.length === 0"
      title="Henüz siparişiniz bulunmuyor"
      description="İlk siparişinizi oluşturmak için mağazayı keşfedebilirsiniz."
      action-text="Alışverişe Başla"
      action-to="/kategori/mac-formalari"
    />
    <div v-else class="flex-col gap-3">
      <div v-for="ord in orders" :key="ord.id" class="card card-body order-row">
        <div class="flex justify-between items-center flex-wrap gap-2">
          <div>
            <strong>{{ ord.orderNumber }}</strong>
            <div class="text-xs text-muted">{{ formatDateTR(ord.createdAt) }} • {{ ord.items.length }} ürün</div>
          </div>
          <div class="flex items-center gap-3">
            <AppBadge variant="primary">{{ getOrderStatusLabel(ord.status) }}</AppBadge>
            <AppPrice :amount="ord.total" />
            <NuxtLink :to="`/hesabim/siparislerim/${ord.id}`">
              <AppButton variant="outline" size="sm">Detay</AppButton>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
