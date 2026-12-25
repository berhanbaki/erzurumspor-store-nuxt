<script setup lang="ts">
import type { BreadcrumbItem } from '~/types'

interface Props {
  items: BreadcrumbItem[]
}

defineProps<Props>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Sayfa yolu">
    <template v-for="(item, idx) in items" :key="item.label">
      <NuxtLink v-if="item.to && idx < items.length - 1" :to="item.to" class="crumb-link">
        {{ item.label }}
      </NuxtLink>
      <span v-else class="crumb-current">{{ item.label }}</span>
      <AppIcon v-if="idx < items.length - 1" name="chevron-right" :size="14" class="crumb-sep" />
    </template>
  </nav>
</template>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 0.84rem;
  margin-bottom: 18px;
  color: var(--text-muted);
}
.crumb-link:hover { color: var(--brand-primary); text-decoration: underline; }
.crumb-current { color: var(--brand-navy); font-weight: 600; }
.crumb-sep { color: #94a3b8; }
</style>
