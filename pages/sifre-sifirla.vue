<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { useFormValidation, validators } from '~/composables/useFormValidation'
import { useToast } from '~/composables/useToast'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Şifre Sıfırlama' })

const auth = useAuth()
const toast = useToast()
const sent = ref(false)
const form = reactive({ email: '' })
const validation = useFormValidation(form, {
  email: [validators.required('E-posta'), validators.email()],
})

async function onSubmit() {
  if (!validation.validateAll()) return
  const ok = await auth.resetPassword(form.email)
  if (ok) {
    sent.value = true
    toast.success('Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.')
  }
}
</script>

<template>
  <div class="card card-body auth-box">
    <h1 style="margin: 0 0 6px; color: var(--brand-navy);">Şifre Sıfırlama</h1>
    <p class="text-sm text-muted mb-4">Kayıtlı e-posta adresinizi girin, size sıfırlama bağlantısı gönderelim.</p>

    <AppAlert v-if="sent" variant="success" class="mb-4">
      Sıfırlama talebi alındı. Lütfen e-posta gelen kutunuzu kontrol edin.
    </AppAlert>

    <form v-else @submit.prevent="onSubmit">
      <FormField label="E-posta" required :error="validation.errors.email">
        <AppInput v-model="form.email" type="email" placeholder="ornek@eposta.com" :invalid="Boolean(validation.errors.email)" />
      </FormField>
      <AppButton type="submit" variant="primary" block :loading="auth.loading.value">
        Sıfırlama Bağlantısı Gönder
      </AppButton>
    </form>

    <AppDivider />
    <NuxtLink to="/giris" class="text-sm text-primary font-bold" style="display: block; text-align: center;">
      ← Giriş sayfasına dön
    </NuxtLink>
  </div>
</template>

<style scoped>
.auth-box { width: min(440px, 100%); padding: 28px; }
</style>
