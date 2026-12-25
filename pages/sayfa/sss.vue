<script setup lang="ts">
useSeoMeta({
  title: 'Sıkça Sorulan Sorular (SSS)',
  description: 'Kargo, iade, beden seçimi, sipariş takibi ve ödeme simülasyonu hakkında sıkça sorulan sorular.',
})

const openIndex = ref<number | null>(0)

const faqs = [
  {
    q: 'Siparişim kaç iş gününde kargoya verilir?',
    a: 'Siparişleriniz onaylandıktan sonra 1 ile 3 iş günü içerisinde (Cumartesi ve Pazar hariç) anlaşmalı kargo firmasına teslim edilir.',
  },
  {
    q: 'Ücretsiz kargo limiti ne kadardır?',
    a: '1.500 TL ve üzeri tüm alışverişlerinizde standart PTT Kargo teslimatı ücretsizdir.',
  },
  {
    q: 'İade ve değişim süresi kaç gündür?',
    a: 'Fatura tarihinden itibaren 14 gün içerisinde, ürün etiketi zarar görmemiş ve kullanılmamış olmak şartıyla iade talebi oluşturabilirsiniz.',
  },
  {
    q: 'Ödeme ekranında gerçek kredi kartı bilgisi girmem gerekiyor mu?',
    a: 'Hayır! Bu proje eğitim amaçlı bir klon olduğundan ödeme adımı tamamen simüle edilmektedir. Herhangi bir 16 haneli test numarası (ör. 4242 4242 4242 4242) kullanabilirsiniz.',
  },
  {
    q: 'Hangi indirim kuponlarını kullanabilirim?',
    a: 'Sepet ekranında DADAS10 (%10), KIS25 (%25), COCUK20 (%20) veya TRIBUN15 (%15) kupon kodlarını deneyebilirsiniz.',
  },
]
</script>

<template>
  <div class="container section">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sıkça Sorulan Sorular' }]" />
    <article class="prose-card">
      <h1>Sıkça Sorulan Sorular (SSS)</h1>
      <p class="mb-4">Alışveriş, kargo, iade ve üyelik süreçleriyle ilgili merak ettiğiniz tüm yanıtlar.</p>

      <div class="flex-col gap-3">
        <div v-for="(item, idx) in faqs" :key="item.q" class="faq-item">
          <button type="button" class="faq-q" @click="openIndex = openIndex === idx ? null : idx">
            <span>{{ item.q }}</span>
            <strong>{{ openIndex === idx ? '−' : '+' }}</strong>
          </button>
          <p v-if="openIndex === idx" class="faq-a">{{ item.a }}</p>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
.faq-item { border: 1px solid var(--border); border-radius: var(--radius-sm); overflow: hidden; }
.faq-q {
  width: 100%;
  text-align: left;
  padding: 14px 18px;
  background: var(--brand-bg);
  border: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  color: var(--brand-navy);
  cursor: pointer;
}
.faq-a { padding: 14px 18px; margin: 0; background: #fff; }
</style>
