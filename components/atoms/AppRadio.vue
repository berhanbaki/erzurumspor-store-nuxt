<script setup lang="ts">
interface Props {
  modelValue: string
  value: string
  name: string
  label: string
}

defineProps<Props>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <label class="app-radio">
    <input
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      @change="$emit('update:modelValue', value)"
    >
    <span>{{ label }}</span>
  </label>
</template>

<style scoped>
.app-radio {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 0.94rem;
}
.app-radio input { accent-color: var(--brand-primary); }
</style>
