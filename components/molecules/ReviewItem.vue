<script setup lang="ts">
import type { Review } from '~/types'
import { formatDateTR } from '~/utils/formatters'

interface Props {
  review: Review
  canDelete?: boolean
}

withDefaults(defineProps<Props>(), {
  canDelete: false,
})

defineEmits<{
  delete: [id: string]
}>()
</script>

<template>
  <div class="review-item card card-body">
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-3">
        <AppAvatar :name="review.userName" :size="36" />
        <div>
          <div class="font-bold">{{ review.userName }}</div>
          <div class="text-xs text-muted">{{ formatDateTR(review.createdAt) }}</div>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <AppRating :rating="review.rating" />
        <AppButton v-if="canDelete" variant="ghost" size="sm" @click="$emit('delete', review.id)">
          <AppIcon name="trash" :size="15" />
        </AppButton>
      </div>
    </div>
    <p class="review-text">{{ review.comment }}</p>
  </div>
</template>

<style scoped>
.review-item { margin-bottom: 12px; }
.review-text { margin: 12px 0 0; color: #334155; font-size: 0.94rem; }
</style>
