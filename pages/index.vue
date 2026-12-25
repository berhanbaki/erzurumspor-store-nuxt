<script setup lang="ts">
import type { ApiResponse, Banner, Campaign, Category, Product } from '~/types'

useSeoMeta({
  title: 'Ana Sayfa',
  description: 'Dadaş Store: 2026-2027 yeni sezon maç formaları, taraftar ürünleri, kışlık koleksiyon ve aksesuarlar.',
  ogTitle: 'Dadaş Store - Mavi-Beyaz Taraftar Mağazası',
  ogDescription: 'Yeni sezon formalar, sweatshirtler, kışlık ürünler ve tribün aksesuarları.',
})

const apiBase = useRuntimeConfig().public.apiBase

const { data: homeData, pending, error } = await useAsyncData('home-catalog', async () => {
  const [bannersRes, catsRes, featuredRes, newRes, bestRes, cmpRes] = await Promise.all([
    $fetch<ApiResponse<Banner[]>>(`${apiBase}/banners`),
    $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`),
    $fetch<ApiResponse<Product[]>>(`${apiBase}/products/featured?limit=8`),
    $fetch<ApiResponse<Product[]>>(`${apiBase}/products/new-arrivals?limit=8`),
    $fetch<ApiResponse<Product[]>>(`${apiBase}/products/bestsellers?limit=4`),
    $fetch<ApiResponse<Campaign[]>>(`${apiBase}/campaigns`),
  ])
  return {
    banners: bannersRes.data ?? [],
    categories: (catsRes.data ?? []).filter((c) => c.featured).slice(0, 6),
    featured: featuredRes.data ?? [],
    newArrivals: newRes.data ?? [],
    bestsellers: bestRes.data ?? [],
    campaigns: (cmpRes.data ?? []).slice(0, 3),
  }
})
</script>

<template>
  <div class="container">
    <HeroCarousel :banners="homeData?.banners ?? []" />

    <!-- Kategoriler -->
    <section class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title">Öne Çıkan Kategoriler</h2>
          <p class="section-subtitle">Yeni sezon formalar, kışlık ürünler ve tribün ekipmanları</p>
        </div>
        <NuxtLink to="/arama">
          <AppButton variant="outline" size="sm">Tüm Ürünleri Gör</AppButton>
        </NuxtLink>
      </div>
      <div class="grid-6">
        <CategoryCard
          v-for="cat in homeData?.categories ?? []"
          :key="cat.slug"
          :category="cat"
        />
      </div>
    </section>

    <!-- Öne Çıkan Ürünler -->
    <section class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title">Öne Çıkan Ürünler</h2>
          <p class="section-subtitle">2026-2027 sezonunun en çok ilgi gören ürünleri</p>
        </div>
        <NuxtLink to="/kategori/mac-formalari">
          <AppButton variant="outline" size="sm">Maç Formalarına Git →</AppButton>
        </NuxtLink>
      </div>
      <ProductGrid
        :products="homeData?.featured ?? []"
        :loading="pending"
        :error="error ? 'Katalog API bağlantısı kurulamadı. Lütfen npm run api komutunun çalıştığından emin olun.' : null"
      />
    </section>

    <!-- Kampanyalar Bandı -->
    <section class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title">Aktif Kampanyalar</h2>
          <p class="section-subtitle">Sepette geçerli özel indirim kuponları</p>
        </div>
        <NuxtLink to="/kampanyalar">
          <AppButton variant="outline" size="sm">Tüm Kampanyalar</AppButton>
        </NuxtLink>
      </div>
      <div class="grid-3">
        <div v-for="cmp in homeData?.campaigns ?? []" :key="cmp.id" class="card card-body campaign-mini">
          <div class="flex justify-between items-center mb-2">
            <AppBadge variant="danger">%{{ cmp.discountRate }} İndirim</AppBadge>
            <AppBadge variant="navy">{{ cmp.couponCode }}</AppBadge>
          </div>
          <h3 style="margin: 8px 0; font-size: 1.05rem; color: var(--brand-navy);">{{ cmp.title }}</h3>
          <p class="text-sm text-muted" style="margin: 0 0 14px;">{{ cmp.description }}</p>
          <NuxtLink :to="`/kategori/${cmp.categorySlug}`">
            <AppButton variant="outline" size="sm" block>Ürünleri İncele</AppButton>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Yeni Sezon -->
    <section class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title">Yeni Gelenler</h2>
          <p class="section-subtitle">Koleksiyona yeni eklenen mavi-beyaz tasarımlar</p>
        </div>
        <NuxtLink to="/arama?sort=newest">
          <AppButton variant="outline" size="sm">Tümünü Gör</AppButton>
        </NuxtLink>
      </div>
      <ProductGrid :products="homeData?.newArrivals ?? []" :loading="pending" />
    </section>

    <!-- Çok Satanlar -->
    <section class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title">Taraftarın Favorileri</h2>
          <p class="section-subtitle">En çok değerlendirilen ve tercih edilen ürünler</p>
        </div>
      </div>
      <ProductGrid :products="homeData?.bestsellers ?? []" :loading="pending" />
    </section>
  </div>
</template>
