<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { useFormValidation, validators } from '~/composables/useFormValidation'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Kayıt Ol' })

const auth = useAuth()
const form = reactive({ displayName: '', email: '', phone: '', password: '' })
const validation = useFormValidation(form, {
  displayName: [validators.required('Ad Soyad'), validators.minLength(3, 'Ad Soyad')],
  email: [validators.required('E-posta'), validators.email()],
  phone: [validators.required('Telefon'), validators.phoneTR()],
  password: [validators.required('Şifre'), validators.minLength(6, 'Şifre')],
})

async function onSubmit() {
  if (!validation.validateAll()) return
  const ok = await auth.registerWithFeedback({ ...form })
  if (ok) await navigateTo('/hesabim')
}
</script>

<template>
  <div class="card card-body auth-box">
    <h1 style="margin: 0 0 6px; color: var(--brand-navy);">Yeni Hesap Oluştur</h1>
    <p class="text-sm text-muted mb-4">Dadaş Store avantajlarından yararlanmak için hemen üye olun.</p>

    <form @submit.prevent="onSubmit">
      <FormField label="Ad Soyad" required :error="validation.errors.displayName">
        <AppInput v-model="form.displayName" placeholder="Adınız Soyadınız" :invalid="Boolean(validation.errors.displayName)" />
      </FormField>
      <FormField label="E-posta" required :error="validation.errors.email">
        <AppInput v-model="form.email" type="email" placeholder="ornek@eposta.com" :invalid="Boolean(validation.errors.email)" />
      </FormField>
      <FormField label="Telefon" required :error="validation.errors.phone">
        <AppInput v-model="form.phone" placeholder="05XX XXX XX XX" :invalid="Boolean(validation.errors.phone)" />
      </FormField>
      <FormField label="Şifre" required :error="validation.errors.password">
        <AppInput v-model="form.password" type="password" placeholder="En az 6 karakter" :invalid="Boolean(validation.errors.password)" />
      </FormField>
      <AppButton type="submit" variant="primary" size="lg" block :loading="auth.loading.value">
        Kayıt Ol
      </AppButton>
    </form>

    <AppDivider />
    <p class="text-sm text-muted" style="text-align: center; margin: 0;">
      Zaten hesabınız var mı? <NuxtLink to="/giris" class="text-primary font-bold">Giriş Yap</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.auth-box { width: min(460px, 100%); padding: 28px; }
</style>
