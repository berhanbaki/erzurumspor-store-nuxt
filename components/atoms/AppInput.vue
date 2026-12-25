<script setup lang="ts">
interface Props {
  modelValue: string | number
  type?: string
  placeholder?: string
  disabled?: boolean
  invalid?: boolean
  id?: string
  name?: string
  autocomplete?: string
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  disabled: false,
  invalid: false,
  id: undefined,
  name: undefined,
  autocomplete: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: []
}>()

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
    :id="id"
    :name="name"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :autocomplete="autocomplete"
    class="app-input"
    :class="{ 'is-invalid': invalid }"
    @input="onInput"
    @blur="$emit('blur')"
  >
</template>

<style scoped>
.app-input {
  width: 100%;
  padding: 10px 13px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: #fff;
  color: var(--text-main);
  font-size: 0.94rem;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
.app-input:focus {
  outline: none;
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 3px rgba(0, 87, 184, 0.14);
}
.app-input.is-invalid {
  border-color: var(--danger);
}
.app-input:disabled {
  background: var(--surface-muted);
  cursor: not-allowed;
}
</style>
