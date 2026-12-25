<script setup lang="ts">
interface Props {
  modelValue: string
  rows?: number
  placeholder?: string
  invalid?: boolean
  id?: string
}

withDefaults(defineProps<Props>(), {
  rows: 4,
  placeholder: '',
  invalid: false,
  id: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: []
}>()

function onInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <textarea
    :id="id"
    :rows="rows"
    :value="modelValue"
    :placeholder="placeholder"
    class="app-textarea"
    :class="{ 'is-invalid': invalid }"
    @input="onInput"
    @blur="$emit('blur')"
  />
</template>

<style scoped>
.app-textarea {
  width: 100%;
  padding: 10px 13px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: #fff;
  color: var(--text-main);
  resize: vertical;
}
.app-textarea:focus {
  outline: none;
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 3px rgba(0, 87, 184, 0.14);
}
.app-textarea.is-invalid { border-color: var(--danger); }
</style>
