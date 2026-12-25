<script setup lang="ts">
import { formatPrice } from '~/utils/formatters'

interface Props {
  amount: number
  strike?: boolean
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  strike: false,
  size: 'md',
})
</script>

<template>
  <span class="app-price" :class="[`price-${size}`, { 'is-strike': strike }]">
    {{ formatPrice(amount) }}
  </span>
</template>

<style scoped>
.app-price { font-weight: 800; color: var(--brand-navy); }
.price-sm { font-size: 0.85rem; }
.price-md { font-size: 1.05rem; }
.price-lg { font-size: 1.55rem; color: var(--brand-primary); }
.is-strike {
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: line-through;
}
</style>
