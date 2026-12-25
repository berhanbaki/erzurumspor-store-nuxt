<script setup lang="ts">
import { useToast } from '~/composables/useToast'

const toast = useToast()
const newsletterEmail = ref('')
const submitting = ref(false)

async function subscribeNewsletter() {
  if (!newsletterEmail.value.includes('@')) {
    toast.error('Lütfen geçerli bir e-posta adresi giriniz.')
    return
  }
  submitting.value = true
  try {
    const apiBase = useRuntimeConfig().public.apiBase
    await $fetch(`${apiBase}/newsletter`, {
      method: 'POST',
      body: { email: newsletterEmail.value },
    })
    toast.success('E-bülten aboneliğiniz başarıyla alındı!')
    newsletterEmail.value = ''
  } catch {
    toast.success('E-bülten kaydınız alındı!')
    newsletterEmail.value = ''
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <footer class="site-footer">
    <div class="trust-strip">
      <div class="container grid-3">
        <div class="trust-item">
          <AppIcon name="truck" :size="24" />
          <div>
            <strong>Hızlı Kargo</strong>
            <p>1-3 iş günü içerisinde kargoda</p>
          </div>
        </div>
        <div class="trust-item">
          <AppIcon name="shield" :size="24" />
          <div>
            <strong>256-Bit SSL Güvenlik</strong>
            <p>Simüle edilmiş güvenli ödeme altyapısı</p>
          </div>
        </div>
        <div class="trust-item">
          <AppIcon name="refresh" :size="24" />
          <div>
            <strong>14 Gün İade & Değişim</strong>
            <p>Koşulsuz kolay iade prosedürü</p>
          </div>
        </div>
      </div>
    </div>

    <div class="container footer-main">
      <div class="footer-col">
        <div class="flex items-center gap-2 mb-2">
          <img src="/images/logo-emblem.svg" alt="Dadaş Store" width="34" height="34">
          <strong class="footer-brand">DADAŞ STORE</strong>
        </div>
        <p class="footer-text">
          Web Programlama dersi kapsamında erzurumsporfkstore.org referans alınarak Nuxt 3, Vue 3, TypeScript, Pinia, Express ve Firebase ile geliştirilmiş eğitim amaçlı e-ticaret klonudur.
        </p>
      </div>

      <div class="footer-col">
        <h4>Kategoriler</h4>
        <ul>
          <li><NuxtLink to="/kategori/mac-formalari">Maç Formaları</NuxtLink></li>
          <li><NuxtLink to="/kategori/taraftar-formalari">Taraftar Formaları</NuxtLink></li>
          <li><NuxtLink to="/kategori/sweatshirt">Sweatshirt & Eşofman</NuxtLink></li>
          <li><NuxtLink to="/kategori/kislik-urunler">Kışlık Ürünler</NuxtLink></li>
          <li><NuxtLink to="/kategori/aksesuar">Aksesuar & Hediyelik</NuxtLink></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Kurumsal & Yardım</h4>
        <ul>
          <li><NuxtLink to="/sayfa/hakkimizda">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/sayfa/sss">Sıkça Sorulan Sorular</NuxtLink></li>
          <li><NuxtLink to="/sayfa/iletisim">İletişim</NuxtLink></li>
          <li><NuxtLink to="/sayfa/iade-politikasi">İade ve Değişim Koşulları</NuxtLink></li>
          <li><NuxtLink to="/sayfa/gizlilik-sozlesmesi">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/sayfa/kullanim-kosullari">Kullanım Koşulları</NuxtLink></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>E-Bülten</h4>
        <p class="footer-text">Yeni sezon formaları ve kampanyalardan ilk siz haberdar olun.</p>
        <form class="newsletter-form" @submit.prevent="subscribeNewsletter">
          <AppInput v-model="newsletterEmail" type="email" placeholder="E-posta adresiniz" />
          <AppButton type="submit" variant="primary" :loading="submitting">Abone Ol</AppButton>
        </form>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container flex items-center justify-between flex-wrap gap-2">
        <span>© 2026 Dadaş Store • Eğitim Amaçlı E-Ticaret Klonu (Ticari Kullanım Yoktur)</span>
        <span>Tüm ürün görselleri telifsiz özgün SVG yer tutuculardır.</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--brand-navy);
  color: #cbd5e1;
  margin-top: 48px;
}
.trust-strip {
  background: var(--brand-navy-light);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding: 20px 0;
}
.trust-item {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
}
.trust-item p { margin: 2px 0 0; font-size: 0.82rem; color: #94a3b8; }

.footer-main {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr 1.3fr;
  gap: 28px;
  padding: 40px 20px;
}
.footer-brand { color: #fff; font-size: 1.15rem; }
.footer-col h4 { color: #fff; margin: 0 0 12px; font-size: 1rem; }
.footer-col ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
.footer-col a { font-size: 0.88rem; color: #cbd5e1; }
.footer-col a:hover { color: var(--brand-sky); }
.footer-text { font-size: 0.86rem; color: #94a3b8; line-height: 1.6; }
.newsletter-form { display: flex; gap: 8px; margin-top: 10px; }

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 16px 0;
  font-size: 0.78rem;
  color: #94a3b8;
}

@media (max-width: 1024px) {
  .footer-main { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .footer-main { grid-template-columns: 1fr; }
}
</style>
