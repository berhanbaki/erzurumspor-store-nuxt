<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { useToast } from '~/composables/useToast'
import { useUiStore } from '~/stores/ui'

useSeoMeta({ title: 'Adreslerim' })

const auth = useAuth()
const uiStore = useUiStore()
const toast = useToast()

async function removeAddr(id: string) {
  await auth.deleteAddress(id)
  toast.info('Adres silindi.')
}
</script>

<template>
  <div class="card card-body">
    <div class="flex justify-between items-center mb-4">
      <h1 class="section-title">Kayıtlı Adreslerim</h1>
      <AppButton variant="primary" size="sm" @click="uiStore.openAddressModal(null)">
        + Yeni Adres Ekle
      </AppButton>
    </div>

    <EmptyState
      v-if="auth.addresses.value.length === 0"
      title="Kayıtlı adresiniz yok"
      description="Hızlı sipariş verebilmek için teslimat adresinizi ekleyin."
    />

    <div v-else class="grid-2">
      <AddressCard
        v-for="addr in auth.addresses.value"
        :key="addr.id"
        :address="addr"
        @edit="uiStore.openAddressModal($event)"
        @delete="removeAddr"
      />
    </div>
  </div>
</template>
