<script setup lang="ts">
import type { Address, ShippingOption } from '~/types'
import { useAuth } from '~/composables/useAuth'
import { useCart } from '~/composables/useCart'
import { useFormValidation, validators } from '~/composables/useFormValidation'
import { useOrders } from '~/composables/useOrders'
import { useToast } from '~/composables/useToast'
import { useUiStore } from '~/stores/ui'
import { formatPrice, maskCardNumber } from '~/utils/formatters'

definePageMeta({
  layout: 'checkout',
  middleware: ['auth', 'cart-not-empty'],
})

useSeoMeta({ title: 'Ödeme' })

const auth = useAuth()
const cart = useCart()
const { createOrder } = useOrders()
const uiStore = useUiStore()
const toast = useToast()

const step = ref(1)
const selectedAddress = ref<Address | null>(null)
const paymentMethod = ref<'kredi_karti' | 'havale'>('kredi_karti')
const submitting = ref(false)

const shippingOptions: ShippingOption[] = [
  {
    id: 'ptt-standart',
    name: 'PTT Kargo Standart Teslimat',
    carrier: 'PTT Kargo',
    estimatedDays: '2-3 İş Günü',
    price: cart.subtotal.value >= cart.freeShippingThreshold ? 0 : 79.9,
  },
  {
    id: 'yurtici-hizli',
    name: 'Hızlı Ekspres Kargo',
    carrier: 'Yurtiçi Kargo',
    estimatedDays: '1-2 İş Günü',
    price: 119.9,
  },
]
const selectedShippingId = ref(shippingOptions[0].id)
const selectedShipping = computed(
  () => shippingOptions.find((s) => s.id === selectedShippingId.value) ?? shippingOptions[0]
)

const cardForm = reactive({
  cardHolder: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
})

const cardValidation = useFormValidation(cardForm, {
  cardHolder: [validators.required('Kart üzerindeki isim'), validators.minLength(3, 'Kart üzerindeki isim')],
  cardNumber: [validators.required('Kart numarası'), validators.cardNumber()],
  expiry: [validators.required('Son kullanma tarihi'), validators.expiry()],
  cvv: [validators.required('CVV'), validators.cvv()],
})

watch(
  () => auth.addresses.value,
  (list) => {
    if (!selectedAddress.value && list.length > 0) {
      selectedAddress.value = list.find((a) => a.isDefault) ?? list[0]
    }
  },
  { immediate: true }
)

function nextToShipping() {
  if (!selectedAddress.value) {
    toast.warning('Lütfen bir teslimat adresi seçin veya yeni adres ekleyin.')
    return
  }
  step.value = 2
}

async function completeOrder() {
  if (!auth.user.value || !selectedAddress.value) return
  if (paymentMethod.value === 'kredi_karti' && !cardValidation.validateAll()) {
    toast.error('Lütfen kart bilgilerini eksiksiz ve doğru giriniz.')
    return
  }

  submitting.value = true
  try {
    const shippingCost = selectedShipping.value.price
    const total = Math.max(0, cart.subtotal.value - cart.discountAmount.value + shippingCost)
    const order = await createOrder({
      userId: auth.user.value.uid,
      items: [...cart.items.value],
      subtotal: cart.subtotal.value,
      discountAmount: cart.discountAmount.value,
      shippingCost,
      total,
      couponCode: cart.couponCode.value,
      shippingAddress: selectedAddress.value,
      shippingOption: selectedShipping.value,
      paymentMethod: paymentMethod.value,
      cardLast4: paymentMethod.value === 'kredi_karti' ? maskCardNumber(cardForm.cardNumber) : undefined,
      status: 'hazirlaniyor',
    })
    cart.clearCart()
    toast.success('Siparişiniz başarıyla oluşturuldu!')
    await navigateTo(`/siparis-onay/${order.id}`)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div>
    <div class="card card-body mb-4">
      <StepIndicator :steps="['Teslimat Adresi', 'Kargo Seçimi', 'Ödeme']" :current-step="step" />
    </div>

    <div class="checkout-layout">
      <div class="card card-body">
        <!-- Adım 1: Adres -->
        <template v-if="step === 1">
          <div class="flex justify-between items-center mb-4">
            <h2 class="section-title">1. Teslimat Adresi</h2>
            <AppButton variant="outline" size="sm" @click="uiStore.openAddressModal(null)">
              + Yeni Adres Ekle
            </AppButton>
          </div>

          <AppAlert v-if="auth.addresses.value.length === 0" variant="warning" class="mb-4">
            Kayıtlı adresiniz bulunmuyor. Devam etmek için yeni adres ekleyiniz.
          </AppAlert>

          <div class="grid-2 mb-4">
            <AddressCard
              v-for="addr in auth.addresses.value"
              :key="addr.id"
              :address="addr"
              selectable
              :selected="selectedAddress?.id === addr.id"
              @select="selectedAddress = $event"
              @edit="uiStore.openAddressModal($event)"
              @delete="auth.deleteAddress($event)"
            />
          </div>

          <div class="flex justify-between">
            <NuxtLink to="/sepet"><AppButton variant="outline">← Sepete Dön</AppButton></NuxtLink>
            <AppButton variant="primary" @click="nextToShipping">Kargo Seçimine Geç →</AppButton>
          </div>
        </template>

        <!-- Adım 2: Kargo -->
        <template v-else-if="step === 2">
          <h2 class="section-title mb-4">2. Kargo Seçimi</h2>
          <div class="flex-col gap-3 mb-4">
            <label
              v-for="opt in shippingOptions"
              :key="opt.id"
              class="card card-body ship-opt"
              :class="{ active: selectedShippingId === opt.id }"
            >
              <div class="flex justify-between items-center">
                <AppRadio v-model="selectedShippingId" :value="opt.id" name="shipping" :label="opt.name" />
                <strong>{{ opt.price === 0 ? 'Ücretsiz' : formatPrice(opt.price) }}</strong>
              </div>
              <span class="text-xs text-muted">{{ opt.carrier }} • Tahmini teslimat: {{ opt.estimatedDays }}</span>
            </label>
          </div>
          <div class="flex justify-between">
            <AppButton variant="outline" @click="step = 1">← Adrese Dön</AppButton>
            <AppButton variant="primary" @click="step = 3">Ödeme Adımına Geç →</AppButton>
          </div>
        </template>

        <!-- Adım 3: Ödeme -->
        <template v-else>
          <h2 class="section-title mb-4">3. Ödeme Bilgileri (Simülasyon)</h2>
          <AppAlert variant="info" class="mb-4">
            Bu ekran eğitim amaçlı simülasyondur. Gerçek kart bilgisi girmeyiniz; herhangi bir 16 haneli test numarası (ör. 4242 4242 4242 4242) kullanabilirsiniz.
          </AppAlert>

          <div class="flex gap-4 mb-4">
            <AppRadio v-model="paymentMethod" value="kredi_karti" name="pay" label="Kredi / Banka Kartı" />
            <AppRadio v-model="paymentMethod" value="havale" name="pay" label="Havale / EFT" />
          </div>

          <div v-if="paymentMethod === 'kredi_karti'">
            <FormField label="Kart Üzerindeki Ad Soyad" required :error="cardValidation.errors.cardHolder">
              <AppInput v-model="cardForm.cardHolder" placeholder="AHMET DADAŞ" :invalid="Boolean(cardValidation.errors.cardHolder)" />
            </FormField>
            <FormField label="Kart Numarası (16 Hane)" required :error="cardValidation.errors.cardNumber">
              <AppInput v-model="cardForm.cardNumber" placeholder="4242 4242 4242 4242" :invalid="Boolean(cardValidation.errors.cardNumber)" />
            </FormField>
            <div class="grid-2">
              <FormField label="Son Kullanma (AA/YY)" required :error="cardValidation.errors.expiry">
                <AppInput v-model="cardForm.expiry" placeholder="12/28" :invalid="Boolean(cardValidation.errors.expiry)" />
              </FormField>
              <FormField label="CVV" required :error="cardValidation.errors.cvv">
                <AppInput v-model="cardForm.cvv" placeholder="123" :invalid="Boolean(cardValidation.errors.cvv)" />
              </FormField>
            </div>
          </div>

          <AppAlert v-else variant="warning" class="mb-4">
            Sipariş onayının ardından banka IBAN bilgileri ve sipariş referans numarası gösterilecektir.
          </AppAlert>

          <div class="flex justify-between mt-4">
            <AppButton variant="outline" @click="step = 2">← Kargoya Dön</AppButton>
            <AppButton variant="primary" size="lg" :loading="submitting" @click="completeOrder">
              Siparişi Onayla ve Bitir
            </AppButton>
          </div>
        </template>
      </div>

      <CheckoutSummary :custom-shipping-cost="selectedShipping.price" :show-coupon="false" />
    </div>
  </div>
</template>

<style scoped>
.ship-opt { cursor: pointer; display: flex; flex-direction: column; gap: 6px; }
.ship-opt.active { border: 2px solid var(--brand-primary); background: #f8fbff; }
</style>
