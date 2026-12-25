<script setup lang="ts">
interface Props {
  modelValue: number
  min?: number
  max?: number
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 99,
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function dec() {
  if (props.modelValue > props.min) emit('update:modelValue', props.modelValue - 1)
}
function inc() {
  if (props.modelValue < props.max) emit('update:modelValue', props.modelValue + 1)
}
</script>

<template>
  <div class="qty-selector">
    <AppButton variant="ghost" size="sm" :disabled="modelValue <= min" aria-label="Azalt" @click="dec">
      <AppIcon name="minus" :size="14" />
    </AppButton>
    <span class="qty-value">{{ modelValue }}</span>
    <AppButton variant="ghost" size="sm" :disabled="modelValue >= max" aria-label="Artır" @click="inc">
      <AppIcon name="plus" :size="14" />
    </AppButton>
  </div>
</template>

<style scoped>
.qty-selector {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: #fff;
}
.qty-value {
  min-width: 34px;
  text-align: center;
  font-weight: 700;
  font-size: 0.92rem;
}
</style>
