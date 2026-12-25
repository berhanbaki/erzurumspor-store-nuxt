<script setup lang="ts">
interface Props {
  label: string
  id?: string
  error?: string
  required?: boolean
  hint?: string
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  error: '',
  required: false,
  hint: '',
})
</script>

<template>
  <div class="form-field">
    <label :for="id" class="field-label">
      {{ label }} <span v-if="required" class="req">*</span>
    </label>
    <slot />
    <p v-if="error" class="field-error">{{ error }}</p>
    <p v-else-if="hint" class="field-hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.form-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
.field-label { font-size: 0.88rem; font-weight: 600; color: var(--brand-navy); }
.req { color: var(--danger); }
.field-error { margin: 0; font-size: 0.8rem; color: var(--danger); font-weight: 500; }
.field-hint { margin: 0; font-size: 0.78rem; color: var(--text-muted); }
</style>
