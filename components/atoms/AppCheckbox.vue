<script setup lang="ts">
interface Props {
  modelValue: boolean
  label: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function onChange(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
}
</script>

<template>
  <label class="app-checkbox">
    <input type="checkbox" :checked="modelValue" :disabled="disabled" @change="onChange">
    <span>{{ label }}</span>
  </label>
</template>

<style scoped>
.app-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 0.92rem;
  color: var(--text-main);
  user-select: none;
}
.app-checkbox input {
  width: 16px;
  height: 16px;
  accent-color: var(--brand-primary);
}
</style>
