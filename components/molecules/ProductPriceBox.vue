<script setup lang="ts">
interface Props {
  price: number
  oldPrice?: number | null
  discountPercent?: number
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  oldPrice: null,
  discountPercent: 0,
  size: 'md',
})
</script>

<template>
  <div class="price-box">
    <AppPrice :amount="price" :size="size" />
    <AppPrice v-if="oldPrice && oldPrice > price" :amount="oldPrice" strike size="sm" />
    <AppBadge v-if="discountPercent > 0" variant="danger">-%{{ discountPercent }}</AppBadge>
  </div>
</template>

<style scoped>
.price-box {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
