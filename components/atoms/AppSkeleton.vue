<script setup lang="ts">
interface Props {
  height?: string
  width?: string
  radius?: string
}

withDefaults(defineProps<Props>(), {
  height: '20px',
  width: '100%',
  radius: '8px',
})
</script>

<template>
  <div
    class="app-skeleton"
    :style="{ height, width, borderRadius: radius }"
    aria-hidden="true"
  />
</template>

<style scoped>
.app-skeleton {
  background: linear-gradient(90deg, #e5edf7 25%, #f1f6fc 50%, #e5edf7 75%);
  background-size: 200% 100%;
  animation: shimmer 1.35s infinite;
}
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
