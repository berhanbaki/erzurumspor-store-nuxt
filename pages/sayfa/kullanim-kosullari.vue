<script setup lang="ts">
useSeoMeta({
  title: 'Kullanım ve Satış Koşulları',
  description: 'Dadaş Store kullanım şartları, teslimat ve garanti koşulları.',
})
</script>

<template>
  <div class="container section">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kullanım Koşulları' }]" />
    <article class="prose-card">
      <h1>Kullanım ve Satış Koşulları</h1>
      <h2>1. Genel Hükümler</h2>
      <p>
        Bu web uygulaması, Web Programlama dersi dönem projesi olarak geliştirilmiş olup tüm alışveriş,
        kargo ve ödeme süreçleri eğitim amaçlı simülasyondur.
      </p>
      <h2>2. Teslimat Süreleri</h2>
      <p>
        Siparişler stok durumuna göre 1-3 iş günü içerisinde kargoya teslim edilir. Mücbir sebepler
        veya stok yenileme durumlarında teslimat süresi yasal 30 günü aşamaz.
      </p>
      <h2>3. Garanti ve Destek</h2>
      <p>
        Üretim kaynaklı kusurlarda ücretsiz değişim veya bedel iadesi sağlanır. Tüm destek talepleri
        <NuxtLink to="/sayfa/iletisim" class="text-primary font-bold">İletişim</NuxtLink> sayfasından iletilebilir.
      </p>
    </article>
  </div>
</template>
