<script setup lang="ts">
interface Props {
  title: string
  description: string
  actionText?: string
  actionTo?: string
}

withDefaults(defineProps<Props>(), {
  actionText: '',
  actionTo: '',
})
</script>

<template>
  <div class="empty-state card card-body">
    <h3 class="empty-title">{{ title }}</h3>
    <p class="empty-desc">{{ description }}</p>
    <NuxtLink v-if="actionText && actionTo" :to="actionTo">
      <AppButton variant="primary">{{ actionText }}</AppButton>
    </NuxtLink>
  </div>
</template>

<style scoped>
.empty-state {
  text-align: center;
  padding: 44px 20px;
}
.empty-title { margin: 0 0 8px; color: var(--brand-navy); font-size: 1.2rem; }
.empty-desc { margin: 0 0 20px; color: var(--text-muted); max-width: 460px; margin-inline: auto; }
</style>
