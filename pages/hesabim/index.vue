<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { useFormValidation, validators } from '~/composables/useFormValidation'
import { useToast } from '~/composables/useToast'

useSeoMeta({ title: 'Profilim' })

const auth = useAuth()
const toast = useToast()

const form = reactive({
  displayName: auth.user.value?.displayName || '',
  phone: auth.user.value?.phone || '',
})

watch(
  () => auth.user.value,
  (u) => {
    if (u) {
      form.displayName = u.displayName
      form.phone = u.phone
    }
  },
  { immediate: true }
)

const validation = useFormValidation(form, {
  displayName: [validators.required('Ad Soyad'), validators.minLength(3, 'Ad Soyad')],
  phone: [validators.required('Telefon'), validators.phoneTR()],
})

async function saveProfile() {
  if (!validation.validateAll()) return
  await auth.updateUserProfile({ ...form })
  toast.success('Profil bilgileriniz güncellendi.')
}
</script>

<template>
  <div class="card card-body">
    <h1 class="section-title mb-2">Profil Bilgilerim</h1>
    <p class="section-subtitle mb-4">Hesap bilgilerinizi buradan güncelleyebilirsiniz.</p>

    <form style="max-width: 520px;" @submit.prevent="saveProfile">
      <FormField label="E-posta">
        <AppInput :model-value="auth.user.value?.email || ''" disabled />
      </FormField>
      <FormField label="Ad Soyad" required :error="validation.errors.displayName">
        <AppInput v-model="form.displayName" :invalid="Boolean(validation.errors.displayName)" />
      </FormField>
      <FormField label="Telefon" required :error="validation.errors.phone">
        <AppInput v-model="form.phone" placeholder="05XX XXX XX XX" :invalid="Boolean(validation.errors.phone)" />
      </FormField>
      <AppButton type="submit" variant="primary">Değişiklikleri Kaydet</AppButton>
    </form>
  </div>
</template>
