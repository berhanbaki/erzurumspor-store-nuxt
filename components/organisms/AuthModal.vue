<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { useFormValidation, validators } from '~/composables/useFormValidation'
import { useUiStore } from '~/stores/ui'

const uiStore = useUiStore()
const auth = useAuth()

const loginForm = reactive({ email: '', password: '' })
const loginValidation = useFormValidation(loginForm, {
  email: [validators.required('E-posta'), validators.email()],
  password: [validators.required('Şifre'), validators.minLength(6, 'Şifre')],
})

const regForm = reactive({ displayName: '', email: '', phone: '', password: '' })
const regValidation = useFormValidation(regForm, {
  displayName: [validators.required('Ad Soyad'), validators.minLength(3, 'Ad Soyad')],
  email: [validators.required('E-posta'), validators.email()],
  phone: [validators.required('Telefon'), validators.phoneTR()],
  password: [validators.required('Şifre'), validators.minLength(6, 'Şifre')],
})

async function handleLogin() {
  if (!loginValidation.validateAll()) return
  const ok = await auth.loginWithFeedback(loginForm.email, loginForm.password)
  if (ok) uiStore.closeAuthModal()
}

async function handleRegister() {
  if (!regValidation.validateAll()) return
  const ok = await auth.registerWithFeedback({ ...regForm })
  if (ok) uiStore.closeAuthModal()
}

function fillDemo() {
  loginForm.email = 'test@dadasstore.com'
  loginForm.password = '123456'
}
</script>

<template>
  <Teleport to="body">
    <div v-if="uiStore.isAuthModalOpen" class="backdrop" @click.self="uiStore.closeAuthModal()">
      <div class="modal-panel">
        <div class="flex items-center justify-between mb-4">
          <h3 style="margin: 0; color: var(--brand-navy);">
            {{ uiStore.authModalTab === 'login' ? 'Üye Girişi' : 'Yeni Hesap Oluştur' }}
          </h3>
          <AppButton variant="ghost" size="sm" @click="uiStore.closeAuthModal()">
            <AppIcon name="close" :size="18" />
          </AppButton>
        </div>

        <div class="flex gap-2 mb-4">
          <AppButton
            :variant="uiStore.authModalTab === 'login' ? 'primary' : 'outline'"
            block
            @click="uiStore.authModalTab = 'login'"
          >
            Giriş Yap
          </AppButton>
          <AppButton
            :variant="uiStore.authModalTab === 'register' ? 'primary' : 'outline'"
            block
            @click="uiStore.authModalTab = 'register'"
          >
            Kayıt Ol
          </AppButton>
        </div>

        <form v-if="uiStore.authModalTab === 'login'" @submit.prevent="handleLogin">
          <FormField label="E-posta" required :error="loginValidation.errors.email">
            <AppInput v-model="loginForm.email" type="email" placeholder="ornek@eposta.com" :invalid="Boolean(loginValidation.errors.email)" />
          </FormField>
          <FormField label="Şifre" required :error="loginValidation.errors.password">
            <AppInput v-model="loginForm.password" type="password" placeholder="••••••" :invalid="Boolean(loginValidation.errors.password)" />
          </FormField>
          <div class="flex justify-between items-center mb-4 text-sm">
            <button type="button" class="link-btn" @click="fillDemo">Test kullanıcısını doldur</button>
            <NuxtLink to="/sifre-sifirla" class="text-primary" @click="uiStore.closeAuthModal()">Şifremi unuttum</NuxtLink>
          </div>
          <AppButton type="submit" variant="primary" block :loading="auth.loading.value">Giriş Yap</AppButton>
        </form>

        <form v-else @submit.prevent="handleRegister">
          <FormField label="Ad Soyad" required :error="regValidation.errors.displayName">
            <AppInput v-model="regForm.displayName" placeholder="Adınız Soyadınız" :invalid="Boolean(regValidation.errors.displayName)" />
          </FormField>
          <FormField label="E-posta" required :error="regValidation.errors.email">
            <AppInput v-model="regForm.email" type="email" placeholder="ornek@eposta.com" :invalid="Boolean(regValidation.errors.email)" />
          </FormField>
          <FormField label="Telefon" required :error="regValidation.errors.phone">
            <AppInput v-model="regForm.phone" placeholder="05XX XXX XX XX" :invalid="Boolean(regValidation.errors.phone)" />
          </FormField>
          <FormField label="Şifre" required :error="regValidation.errors.password">
            <AppInput v-model="regForm.password" type="password" placeholder="En az 6 karakter" :invalid="Boolean(regValidation.errors.password)" />
          </FormField>
          <AppButton type="submit" variant="primary" block :loading="auth.loading.value">Kayıt Ol</AppButton>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.link-btn { background: none; border: 0; color: var(--brand-primary); cursor: pointer; padding: 0; font-weight: 600; }
</style>
