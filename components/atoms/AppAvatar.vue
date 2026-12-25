<script setup lang="ts">
interface Props {
  name: string
  size?: number
}

const props = withDefaults(defineProps<Props>(), {
  size: 40,
})

const initials = computed(() =>
  props.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('') || 'Ü'
)
</script>

<template>
  <span class="app-avatar" :style="{ width: `${size}px`, height: `${size}px`, fontSize: `${Math.round(size * 0.4)}px` }">
    {{ initials }}
  </span>
</template>

<style scoped>
.app-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--brand-primary);
  color: #fff;
  font-weight: 800;
  flex-shrink: 0;
}
</style>
