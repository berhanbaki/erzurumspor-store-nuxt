<script setup lang="ts">
import type { CartItem } from '~/types'

interface Props {
  item: CartItem
  compact?: boolean
}

withDefaults(defineProps<Props>(), {
  compact: false,
})

defineEmits<{
  updateQuantity: [quantity: number]
  remove: []
}>()
</script>

<template>
  <div class="cart-row" :class="{ compact }">
    <NuxtLink :to="`/urun/${item.productId}`" class="cart-thumb">
      <img :src="item.image" :alt="item.name">
    </NuxtLink>
    <div class="cart-info">
      <NuxtLink :to="`/urun/${item.productId}`" class="cart-name">{{ item.name }}</NuxtLink>
      <div class="cart-meta">
        <AppBadge variant="neutral">Beden: {{ item.size }}</AppBadge>
        <span class="text-xs text-muted">{{ item.color }}</span>
      </div>
      <div class="cart-actions-row">
        <QuantitySelector
          :model-value="item.quantity"
          :max="item.stock"
          @update:model-value="$emit('updateQuantity', $event)"
        />
        <AppPrice :amount="item.price * item.quantity" size="sm" />
      </div>
    </div>
    <AppButton variant="ghost" size="sm" aria-label="Ürünü kaldır" @click="$emit('remove')">
      <AppIcon name="trash" :size="16" />
    </AppButton>
  </div>
</template>

<style scoped>
.cart-row {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
}
.cart-thumb {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-sm);
  background: var(--surface-muted);
  padding: 4px;
  flex-shrink: 0;
}
.cart-row.compact .cart-thumb { width: 58px; height: 58px; }
.cart-info { flex: 1; min-width: 0; }
.cart-name { display: block; font-weight: 700; font-size: 0.92rem; color: var(--brand-navy); margin-bottom: 5px; }
.cart-meta { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
.cart-actions-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
</style>
