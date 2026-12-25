<script setup lang="ts">
interface Props {
  sizes: string[]
  modelValue: string
}

defineProps<Props>()

defineEmits<{
  'update:modelValue': [size: string]
}>()
</script>

<template>
  <div class="size-selector">
    <button
      v-for="sz in sizes"
      :key="sz"
      type="button"
      class="size-btn"
      :class="{ active: modelValue === sz }"
      @click="$emit('update:modelValue', sz)"
    >
      {{ sz }}
    </button>
  </div>
</template>

<style scoped>
.size-selector { display: flex; flex-wrap: wrap; gap: 8px; }
.size-btn {
  min-width: 44px;
  padding: 8px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: #fff;
  color: var(--brand-navy);
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
}
.size-btn:hover { border-color: var(--brand-primary); }
.size-btn.active {
  background: var(--brand-primary);
  border-color: var(--brand-primary);
  color: #fff;
}
</style>
