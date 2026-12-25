<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

interface Props {
  modelValue: string
  suggestions?: SearchSuggestion[]
  placeholder?: string
}

withDefaults(defineProps<Props>(), {
  suggestions: () => [],
  placeholder: 'Forma, sweatshirt, bayrak veya stok kodu ara...',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: [query: string]
  selectSuggestion: [suggestion: SearchSuggestion]
}>()

const isFocused = ref(false)

function handleSubmit() {
  isFocused.value = false
  emit('submit', '')
}

function handleBlur() {
  setTimeout(() => {
    isFocused.value = false
  }, 180)
}
</script>

<template>
  <div class="search-bar-wrap">
    <form class="search-form" @submit.prevent="handleSubmit">
      <AppInput
        :model-value="modelValue"
        :placeholder="placeholder"
        @update:model-value="$emit('update:modelValue', $event)"
        @focus="isFocused = true"
        @blur="handleBlur"
      />
      <AppButton type="submit" variant="primary" size="md" aria-label="Ara">
        <AppIcon name="search" :size="17" />
      </AppButton>
    </form>

    <div v-if="isFocused && suggestions.length > 0" class="suggestions-dropdown">
      <button
        v-for="item in suggestions"
        :key="item.id"
        type="button"
        class="suggestion-item"
        @mousedown.prevent="$emit('selectSuggestion', item)"
      >
        <img :src="item.image" :alt="item.name" class="sug-img">
        <div class="sug-meta">
          <span class="sug-name">{{ item.name }}</span>
          <span class="sug-cat">{{ item.categoryName }}</span>
        </div>
        <AppPrice :amount="item.price" size="sm" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.search-bar-wrap { position: relative; width: 100%; }
.search-form { display: flex; gap: 6px; }
.suggestions-dropdown {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  z-index: 400;
  overflow: hidden;
}
.suggestion-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border: 0;
  border-bottom: 1px solid var(--surface-muted);
  background: #fff;
  cursor: pointer;
  text-align: left;
}
.suggestion-item:hover { background: var(--brand-bg); }
.sug-img { width: 40px; height: 40px; object-fit: contain; border-radius: 6px; background: var(--surface-muted); }
.sug-meta { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.sug-name { font-size: 0.88rem; font-weight: 600; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sug-cat { font-size: 0.76rem; color: var(--text-muted); }
</style>
