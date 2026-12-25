<script setup lang="ts">
useSeoMeta({
  title: 'Hakkımızda',
  description: 'Dadaş Store hakkında bilgiler, vizyonumuz ve eğitim projesi kapsamı.',
})
</script>

<template>
  <div class="container section">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Hakkımızda' }]" />
    <article class="prose-card">
      <h1>Hakkımızda</h1>
      <p>
        <strong>Dadaş Store</strong>, sporun ve kış kültürünün başkenti Erzurum'un mavi-beyaz taraftar ruhunu
        dijital alışveriş deneyimine taşımak amacıyla <em>erzurumsporfkstore.org</em> referans alınarak
        Web Programlama Dönem Projesi kapsamında geliştirilmiş bir ön yüz klonudur.
      </p>
      <h2>Mimari ve Teknoloji Yaklaşımımız</h2>
      <p>
        Uygulama Nuxt 3, Vue 3 Composition API, strict TypeScript, Pinia durum yönetimi ve Atomic Design
        bileşen hiyerarşisi kullanılarak inşa edilmiştir. Katalog verileri yerel Express REST API üzerinden,
        kullanıcıya özel sepet, adres, sipariş, favori ve yorum verileri ise Firebase Authentication ve
        Cloud Firestore üzerinden yönetilmektedir.
      </p>
      <h2>Etik ve Telif Politikası</h2>
      <p>
        Bu platform yalnızca akademik/eğitim amaçlıdır; ticari satış yapılmaz. Hedef sitenin orijinal
        logoları ve ürün fotoğrafları kopyalanmamış, tüm ürün görselleri ve metinleri özgün SVG yer
        tutucular ve sentetik örnek verilerle oluşturulmuştur.
      </p>
    </article>
  </div>
</template>
