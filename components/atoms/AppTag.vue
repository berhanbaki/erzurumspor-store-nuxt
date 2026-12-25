<script setup lang="ts">
interface Props {
  active?: boolean
  clickable?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false,
  clickable: false,
})
</script>

<template>
  <span class="app-tag" :class="{ active, clickable }">
    <slot />
  </span>
</template>

<style scoped>
.app-tag {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: #fff;
  color: var(--text-main);
  font-size: 0.82rem;
  font-weight: 600;
}
.app-tag.clickable { cursor: pointer; }
.app-tag.clickable:hover { border-color: var(--brand-primary); color: var(--brand-primary); }
.app-tag.active {
  background: var(--brand-primary);
  border-color: var(--brand-primary);
  color: #fff;
}
</style>
