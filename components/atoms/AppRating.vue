<script setup lang="ts">
interface Props {
  rating: number
  count?: number
}

withDefaults(defineProps<Props>(), {
  count: undefined,
})
</script>

<template>
  <div class="app-rating" :aria-label="`${rating} / 5 yıldız`">
    <span
      v-for="star in 5"
      :key="star"
      class="star-glyph"
      :class="{ filled: star <= Math.round(rating) }"
    >★</span>
    <span class="rating-num">{{ rating.toFixed(1) }}</span>
    <span v-if="count !== undefined" class="rating-count">({{ count }})</span>
  </div>
</template>

<style scoped>
.app-rating {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 0.85rem;
}
.star-glyph { color: #cbd5e1; font-size: 0.95rem; }
.star-glyph.filled { color: #f59e0b; }
.rating-num { font-weight: 700; margin-left: 4px; color: var(--text-main); }
.rating-count { color: var(--text-muted); font-size: 0.8rem; }
</style>
