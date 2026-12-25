import { useUiStore } from '~/stores/ui'
import type { ToastVariant } from '~/types'

export function useToast() {
  const uiStore = useUiStore()
  return {
    toasts: computed(() => uiStore.toasts),
    show: (message: string, variant: ToastVariant = 'info') => uiStore.showToast(message, variant),
    success: (message: string) => uiStore.showToast(message, 'success'),
    error: (message: string) => uiStore.showToast(message, 'error'),
    warning: (message: string) => uiStore.showToast(message, 'warning'),
    dismiss: (id: string) => uiStore.dismissToast(id),
  }
}
