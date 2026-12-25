<script setup lang="ts">
interface Props {
  size?: number
  label?: string
}

withDefaults(defineProps<Props>(), {
  size: 32,
  label: 'Yükleniyor...',
})
</script>

<template>
  <div class="spinner-wrap" role="status">
    <span class="spinner-ring" :style="{ width: `${size}px`, height: `${size}px` }" />
    <span v-if="label" class="spinner-label">{{ label }}</span>
  </div>
</template>

<style scoped>
.spinner-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 24px;
}
.spinner-ring {
  border: 3px solid var(--border);
  border-top-color: var(--brand-primary);
  border-radius: 50%;
  animation: spin 0.75s linear infinite;
}
.spinner-label { color: var(--text-muted); font-size: 0.9rem; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
