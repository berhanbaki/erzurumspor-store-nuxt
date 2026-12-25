<script setup lang="ts">
interface Props {
  steps: string[]
  currentStep: number
}

defineProps<Props>()
</script>

<template>
  <ol class="step-indicator">
    <li
      v-for="(step, idx) in steps"
      :key="step"
      class="step-item"
      :class="{ active: idx + 1 === currentStep, done: idx + 1 < currentStep }"
    >
      <span class="step-num">
        <AppIcon v-if="idx + 1 < currentStep" name="check" :size="14" />
        <template v-else>{{ idx + 1 }}</template>
      </span>
      <span class="step-label">{{ step }}</span>
    </li>
  </ol>
</template>

<style scoped>
.step-indicator {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}
.step-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-muted);
  font-weight: 600;
  font-size: 0.9rem;
}
.step-num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid var(--border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.82rem;
  font-weight: 800;
}
.step-item.active { color: var(--brand-primary); }
.step-item.active .step-num { border-color: var(--brand-primary); background: var(--brand-primary); color: #fff; }
.step-item.done { color: var(--success); }
.step-item.done .step-num { border-color: var(--success); background: var(--success); color: #fff; }
</style>
