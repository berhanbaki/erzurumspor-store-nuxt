<script setup lang="ts">
interface Props {
  spacing?: string
}

withDefaults(defineProps<Props>(), {
  spacing: '16px',
})
</script>

<template>
  <hr class="app-divider" :style="{ margin: `${spacing} 0` }">
</template>

<style scoped>
.app-divider {
  border: 0;
  border-top: 1px solid var(--border);
}
</style>
