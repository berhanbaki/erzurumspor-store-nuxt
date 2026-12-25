<script setup lang="ts">
useSeoMeta({
  title: 'Gizlilik Politikası ve KVKK',
  description: 'Dadaş Store gizlilik sözleşmesi ve kişisel verilerin korunması aydınlatma metni.',
})
</script>

<template>
  <div class="container section">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Gizlilik Politikası' }]" />
    <article class="prose-card">
      <h1>Gizlilik Politikası ve KVKK Aydınlatma Metni</h1>
      <p>
        Dadaş Store eğitim projesi kapsamında kullanıcıların kişisel verilerinin korunması ve gizliliği
        esas alınır. Bu sayfa Nuxt 3 SSG (statik ön-üretim) stratejisi ile derlenmektedir.
      </p>
      <h2>Toplanan Veriler ve Saklama</h2>
      <p>
        Üyelik oluşturma, sepet senkronizasyonu, adres defteri ve sipariş simülasyonu için ad-soyad,
        e-posta, telefon ve teslimat adresi bilgileri Firebase Authentication ve Cloud Firestore
        üzerinde kullanıcıya özel güvenlik kurallarıyla (<code>firestore.rules</code>) korunur.
      </p>
      <h2>Ödeme Güvenliği</h2>
      <p>
        Ödeme adımında kredi kartı numarası yalnızca istemci doğrulaması için kullanılır ve tam kart
        bilgisi hiçbir sunucuya veya veritabanına kaydedilmez.
      </p>
    </article>
  </div>
</template>
