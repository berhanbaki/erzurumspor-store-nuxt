<script setup lang="ts">
import { useToast } from '~/composables/useToast'

const toast = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="toast-stack" aria-live="polite">
      <div
        v-for="item in toast.toasts.value"
        :key="item.id"
        class="toast-card"
        :class="`toast-${item.variant}`"
      >
        <span>{{ item.message }}</span>
        <button type="button" class="toast-close" aria-label="Kapat" @click="toast.dismiss(item.id)">
          <AppIcon name="close" :size="14" />
        </button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-stack {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 1200;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 360px;
}
.toast-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  color: #fff;
  font-size: 0.88rem;
  font-weight: 600;
  box-shadow: var(--shadow-md);
}
.toast-success { background: #059669; }
.toast-error { background: #dc2626; }
.toast-warning { background: #d97706; }
.toast-info { background: var(--brand-navy); }
.toast-close {
  background: transparent;
  border: 0;
  color: #fff;
  cursor: pointer;
  display: inline-flex;
  padding: 2px;
}
</style>
