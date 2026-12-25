<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'navy' | 'danger' | 'success' | 'warning' | 'neutral'
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
})
</script>

<template>
  <span class="app-badge" :class="`badge-${variant}`">
    <slot />
  </span>
</template>

<style scoped>
.app-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.badge-primary { background: #dbeafe; color: #1d4ed8; }
.badge-navy { background: var(--brand-navy); color: #fff; }
.badge-danger { background: #fee2e2; color: #b91c1c; }
.badge-success { background: #d1fae5; color: #047857; }
.badge-warning { background: #fef3c7; color: #b45309; }
.badge-neutral { background: var(--surface-muted); color: var(--text-muted); }
</style>
