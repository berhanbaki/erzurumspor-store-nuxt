<script setup lang="ts">
import type { ApiResponse, Brand } from '~/types'

useSeoMeta({
  title: 'Markalar',
  description: 'Dadaş Store koleksiyonunda yer alan tüm spor giyim ve aksesuar markaları.',
})

const apiBase = useRuntimeConfig().public.apiBase
const { data, pending, error } = await useAsyncData('all-brands', async () => {
  const res = await $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`)
  return res.data ?? []
})
</script>

<template>
  <div class="container section">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Markalar' }]" />
    <h1 class="section-title mb-2">Markalarımız</h1>
    <p class="section-subtitle mb-4">Koleksiyonumuzda yer alan özgün eğitim projesi spor ve taraftar markaları</p>

    <AppSpinner v-if="pending" />
    <AppAlert v-else-if="error" variant="danger">Markalar yüklenemedi.</AppAlert>
    <div v-else class="grid-4">
      <NuxtLink
        v-for="brand in data ?? []"
        :key="brand.slug"
        :to="`/markalar/${brand.slug}`"
        class="card card-body brand-card"
      >
        <img :src="brand.logo" :alt="brand.name" width="48" height="48">
        <h3 style="margin: 12px 0 6px; color: var(--brand-navy);">{{ brand.name }}</h3>
        <p class="text-sm text-muted" style="margin: 0 0 10px;">{{ brand.description }}</p>
        <AppBadge variant="primary">{{ brand.productCount }} ürün</AppBadge>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.brand-card { transition: transform 0.16s ease, border-color 0.16s ease; }
.brand-card:hover { transform: translateY(-3px); border-color: var(--brand-primary); }
</style>
