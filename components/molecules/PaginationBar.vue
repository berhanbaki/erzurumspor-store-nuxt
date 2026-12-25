<script setup lang="ts">
interface Props {
  page: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:page': [page: number]
}>()

const pages = computed(() => {
  const arr: number[] = []
  for (let i = 1; i <= props.totalPages; i += 1) {
    arr.push(i)
  }
  return arr
})
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination-bar" aria-label="Sayfalama">
    <AppButton
      variant="outline"
      size="sm"
      :disabled="page <= 1"
      @click="emit('update:page', page - 1)"
    >
      <AppIcon name="chevron-left" :size="15" /> Önceki
    </AppButton>

    <AppButton
      v-for="p in pages"
      :key="p"
      :variant="p === page ? 'primary' : 'outline'"
      size="sm"
      @click="emit('update:page', p)"
    >
      {{ p }}
    </AppButton>

    <AppButton
      variant="outline"
      size="sm"
      :disabled="page >= totalPages"
      @click="emit('update:page', page + 1)"
    >
      Sonraki <AppIcon name="chevron-right" :size="15" />
    </AppButton>
  </nav>
</template>

<style scoped>
.pagination-bar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 28px;
  flex-wrap: wrap;
}
</style>
