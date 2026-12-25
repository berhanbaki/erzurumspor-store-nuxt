<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { useFormValidation, validators } from '~/composables/useFormValidation'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Giriş Yap' })

const route = useRoute()
const auth = useAuth()
const form = reactive({ email: '', password: '' })
const validation = useFormValidation(form, {
  email: [validators.required('E-posta'), validators.email()],
  password: [validators.required('Şifre'), validators.minLength(6, 'Şifre')],
})

async function onSubmit() {
  if (!validation.validateAll()) return
  const ok = await auth.loginWithFeedback(form.email, form.password)
  if (ok) {
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/hesabim'
    await navigateTo(redirect)
  }
}

function fillDemo() {
  form.email = 'test@dadasstore.com'
  form.password = '123456'
}
</script>

<template>
  <div class="card card-body auth-box">
    <h1 style="margin: 0 0 6px; color: var(--brand-navy);">Üye Girişi</h1>
    <p class="text-sm text-muted mb-4">Siparişlerinizi takip etmek ve hızlı ödeme yapmak için giriş yapın.</p>

    <form @submit.prevent="onSubmit">
      <FormField label="E-posta" required :error="validation.errors.email">
        <AppInput v-model="form.email" type="email" placeholder="test@dadasstore.com" :invalid="Boolean(validation.errors.email)" />
      </FormField>
      <FormField label="Şifre" required :error="validation.errors.password">
        <AppInput v-model="form.password" type="password" placeholder="••••••" :invalid="Boolean(validation.errors.password)" />
      </FormField>

      <div class="flex justify-between items-center mb-4 text-sm">
        <button type="button" class="demo-btn" @click="fillDemo">Test hesabını doldur</button>
        <NuxtLink to="/sifre-sifirla" class="text-primary">Şifremi unuttum</NuxtLink>
      </div>

      <AppButton type="submit" variant="primary" size="lg" block :loading="auth.loading.value">
        Giriş Yap
      </AppButton>
    </form>

    <AppDivider />
    <p class="text-sm text-muted" style="text-align: center; margin: 0;">
      Henüz üye değil misiniz? <NuxtLink to="/kayit" class="text-primary font-bold">Kayıt Ol</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.auth-box { width: min(440px, 100%); padding: 28px; }
.demo-btn { background: none; border: 0; color: var(--brand-primary); font-weight: 600; cursor: pointer; padding: 0; }
</style>
