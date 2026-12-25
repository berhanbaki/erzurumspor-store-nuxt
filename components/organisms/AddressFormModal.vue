<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { useFormValidation, validators } from '~/composables/useFormValidation'
import { useToast } from '~/composables/useToast'
import { useUiStore } from '~/stores/ui'

const uiStore = useUiStore()
const auth = useAuth()
const toast = useToast()

const form = reactive({
  title: '',
  fullName: '',
  phone: '',
  city: 'Erzurum',
  district: '',
  fullAddress: '',
  postalCode: '25100',
})
const isDefault = ref(true)

const validation = useFormValidation(form, {
  title: [validators.required('Adres başlığı')],
  fullName: [validators.required('Ad Soyad'), validators.minLength(3, 'Ad Soyad')],
  phone: [validators.required('Telefon'), validators.phoneTR()],
  city: [validators.required('İl')],
  district: [validators.required('İlçe')],
  fullAddress: [validators.required('Açık adres'), validators.minLength(10, 'Açık adres')],
  postalCode: [validators.required('Posta kodu')],
})

watch(
  () => uiStore.isAddressModalOpen,
  (open) => {
    if (!open) return
    const ed = uiStore.editingAddress
    if (ed) {
      form.title = ed.title
      form.fullName = ed.fullName
      form.phone = ed.phone
      form.city = ed.city
      form.district = ed.district
      form.fullAddress = ed.fullAddress
      form.postalCode = ed.postalCode
      isDefault.value = ed.isDefault
    } else {
      form.title = ''
      form.fullName = auth.user.value?.displayName || ''
      form.phone = auth.user.value?.phone || ''
      form.city = 'Erzurum'
      form.district = ''
      form.fullAddress = ''
      form.postalCode = '25100'
      isDefault.value = true
    }
    validation.clearErrors()
  }
)

async function handleSubmit() {
  if (!validation.validateAll()) return
  await auth.saveAddress(
    { ...form, isDefault: isDefault.value },
    uiStore.editingAddress?.id
  )
  toast.success(uiStore.editingAddress ? 'Adres güncellendi.' : 'Yeni adres kaydedildi.')
  uiStore.closeAddressModal()
}
</script>

<template>
  <Teleport to="body">
    <div v-if="uiStore.isAddressModalOpen" class="backdrop" @click.self="uiStore.closeAddressModal()">
      <div class="modal-panel">
        <div class="flex justify-between items-center mb-4">
          <h3 style="margin: 0; color: var(--brand-navy);">
            {{ uiStore.editingAddress ? 'Adresi Düzenle' : 'Yeni Adres Ekle' }}
          </h3>
          <AppButton variant="ghost" size="sm" @click="uiStore.closeAddressModal()">
            <AppIcon name="close" :size="18" />
          </AppButton>
        </div>

        <form @submit.prevent="handleSubmit">
          <FormField label="Adres Başlığı" required :error="validation.errors.title">
            <AppInput v-model="form.title" placeholder="Örn. Ev, İş, Yurt" :invalid="Boolean(validation.errors.title)" />
          </FormField>
          <div class="grid-2">
            <FormField label="Ad Soyad" required :error="validation.errors.fullName">
              <AppInput v-model="form.fullName" :invalid="Boolean(validation.errors.fullName)" />
            </FormField>
            <FormField label="Telefon" required :error="validation.errors.phone">
              <AppInput v-model="form.phone" placeholder="05XX XXX XX XX" :invalid="Boolean(validation.errors.phone)" />
            </FormField>
          </div>
          <div class="grid-3">
            <FormField label="İl" required :error="validation.errors.city">
              <AppInput v-model="form.city" :invalid="Boolean(validation.errors.city)" />
            </FormField>
            <FormField label="İlçe" required :error="validation.errors.district">
              <AppInput v-model="form.district" :invalid="Boolean(validation.errors.district)" />
            </FormField>
            <FormField label="Posta Kodu" required :error="validation.errors.postalCode">
              <AppInput v-model="form.postalCode" :invalid="Boolean(validation.errors.postalCode)" />
            </FormField>
          </div>
          <FormField label="Açık Adres" required :error="validation.errors.fullAddress">
            <AppTextarea v-model="form.fullAddress" :rows="3" placeholder="Mahalle, cadde, bina ve daire no" :invalid="Boolean(validation.errors.fullAddress)" />
          </FormField>

          <div class="mb-4">
            <AppCheckbox v-model="isDefault" label="Varsayılan teslimat adresi olarak ayarla" />
          </div>

          <div class="flex justify-between gap-2">
            <AppButton variant="outline" @click="uiStore.closeAddressModal()">İptal</AppButton>
            <AppButton type="submit" variant="primary">Adresi Kaydet</AppButton>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
