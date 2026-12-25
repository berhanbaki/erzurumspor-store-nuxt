<script setup lang="ts">
import type { Category } from '~/types'

interface Props {
  category: Category
}

defineProps<Props>()
</script>

<template>
  <NuxtLink :to="`/kategori/${category.slug}`" class="category-card card">
    <div class="cat-img-box">
      <img :src="category.image" :alt="category.name" loading="lazy">
    </div>
    <div class="cat-info">
      <h3 class="cat-name">{{ category.name }}</h3>
      <span v-if="category.productCount !== undefined" class="cat-count">{{ category.productCount }} ürün</span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 14px 10px;
  transition: transform 0.18s ease, border-color 0.18s ease;
}
.category-card:hover {
  transform: translateY(-2px);
  border-color: var(--brand-primary);
}
.cat-img-box {
  width: 74px;
  height: 74px;
  margin-bottom: 10px;
}
.cat-name { margin: 0; font-size: 0.9rem; font-weight: 700; color: var(--brand-navy); }
.cat-count { font-size: 0.78rem; color: var(--text-muted); margin-top: 2px; display: block; }
</style>
