<script setup lang="ts">
useSeoMeta({
  title: 'İade ve Değişim Koşulları',
  description: 'Dadaş Store 14 gün iade ve değişim prosedürü, kargo gönderim adımları.',
})
</script>

<template>
  <div class="container section">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'İade ve Değişim Koşulları' }]" />
    <article class="prose-card">
      <h1>İade ve Değişim Koşulları</h1>
      <p>
        Teslim aldığınız ürünlerle ilgili iade talebinizi fatura tarihinden itibaren en geç 14 gün
        içerisinde <strong>Hesabım → Siparişlerim</strong> alanından oluşturabilirsiniz.
      </p>
      <h2>İade Gönderim Adımları</h2>
      <ol>
        <li>Hesabınızdaki sipariş detay sayfasından iade referans numaranızı not ediniz.</li>
        <li>Ürünü orijinal etiketi ve faturası ile birlikte zarar görmeyecek şekilde paketleyiniz.</li>
        <li>Anlaşmalı kargo şubesine sipariş referans kodunuzla teslim ediniz.</li>
      </ol>
      <h2>İadenin Kabul Edilmediği Durumlar</h2>
      <ul>
        <li>Ürün etiketinin koparılmış, yırtılmış veya zarar görmüş olması.</li>
        <li>Ürünün kullanılmış, yıkanmış veya gönderilenden farklı durumda olması.</li>
        <li>Fatura tarihinden itibaren 14 günlük yasal sürenin aşılması.</li>
      </ul>
      <h2>Ücret İadesi</h2>
      <p>
        İade şartlarına uygunluğu onaylanan siparişlerin bedeli 10 iş günü içerisinde ödeme yapılan
        yönteme iade edilir.
      </p>
    </article>
  </div>
</template>
