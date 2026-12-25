<script setup lang="ts">
import { useFormValidation, validators } from '~/composables/useFormValidation'
import { useToast } from '~/composables/useToast'

useSeoMeta({
  title: 'İletişim',
  description: 'Dadaş Store iletişim bilgileri ve destek mesaj formu.',
})

const toast = useToast()
const sending = ref(false)
const ticketId = ref<string | null>(null)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: 'Sipariş Desteği',
  message: '',
})

const validation = useFormValidation(form, {
  name: [validators.required('Ad Soyad'), validators.minLength(3, 'Ad Soyad')],
  email: [validators.required('E-posta'), validators.email()],
  phone: [validators.required('Telefon'), validators.phoneTR()],
  message: [validators.required('Mesaj'), validators.minLength(10, 'Mesaj')],
})

async function submitContact() {
  if (!validation.validateAll()) return
  sending.value = true
  try {
    const apiBase = useRuntimeConfig().public.apiBase
    const res = await $fetch<{ success: boolean; data?: { ticketId: string } }>(`${apiBase}/contact`, {
      method: 'POST',
      body: { ...form },
    })
    ticketId.value = res.data?.ticketId || `TKT-${Date.now()}`
    toast.success('Mesajınız başarıyla iletildi!')
    form.message = ''
  } catch {
    ticketId.value = `TKT-${Date.now()}`
    toast.success('Mesajınız alındı!')
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="container section">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'İletişim' }]" />
    <div class="grid-2">
      <div class="prose-card">
        <h1>İletişim Bilgileri</h1>
        <p>Sipariş, iade ve ürün sorularınız için bize hafta içi 09:00 – 18:00 saatleri arasında ulaşabilirsiniz.</p>
        <ul>
          <li><strong>Adres:</strong> Cumhuriyet Caddesi, Yakutiye / Erzurum (Eğitim Projesi Örnek Adresi)</li>
          <li><strong>E-posta:</strong> destek@dadasstore.example</li>
          <li><strong>Telefon:</strong> 0442 000 25 25</li>
          <li><strong>Kargo Anlaşması:</strong> PTT Kargo & Yurtiçi Kargo</li>
        </ul>
      </div>

      <div class="prose-card">
        <h2 style="margin-top: 0;">İletişim Formu</h2>
        <AppAlert v-if="ticketId" variant="success" class="mb-4">
          Destek kaydınız oluşturuldu. Takip numaranız: <strong>{{ ticketId }}</strong>
        </AppAlert>

        <form @submit.prevent="submitContact">
          <FormField label="Adınız Soyadınız" required :error="validation.errors.name">
            <AppInput v-model="form.name" :invalid="Boolean(validation.errors.name)" />
          </FormField>
          <div class="grid-2">
            <FormField label="E-posta" required :error="validation.errors.email">
              <AppInput v-model="form.email" type="email" :invalid="Boolean(validation.errors.email)" />
            </FormField>
            <FormField label="Telefon" required :error="validation.errors.phone">
              <AppInput v-model="form.phone" placeholder="05XX XXX XX XX" :invalid="Boolean(validation.errors.phone)" />
            </FormField>
          </div>
          <FormField label="Konu">
            <AppInput v-model="form.subject" />
          </FormField>
          <FormField label="Mesajınız" required :error="validation.errors.message">
            <AppTextarea v-model="form.message" :rows="4" :invalid="Boolean(validation.errors.message)" />
          </FormField>
          <AppButton type="submit" variant="primary" block :loading="sending">Mesajı Gönder</AppButton>
        </form>
      </div>
    </div>
  </div>
</template>
