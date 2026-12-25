<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  product: Product
  isFavorite?: boolean
}

withDefaults(defineProps<Props>(), {
  isFavorite: false,
})

defineEmits<{
  addToCart: [product: Product]
  toggleFavorite: [productId: string]
  quickView: [product: Product]
}>()
</script>

<template>
  <article class="product-card card">
    <div class="media-wrap">
      <div class="badge-stack">
        <AppBadge v-if="product.discountPercent > 0" variant="danger">-%{{ product.discountPercent }}</AppBadge>
        <AppBadge v-if="product.isNew" variant="primary">YENİ</AppBadge>
        <AppBadge v-if="!product.inStock" variant="neutral">TÜKENDİ</AppBadge>
      </div>

      <div class="hover-actions">
        <button
          type="button"
          class="icon-circle"
          :class="{ 'fav-active': isFavorite }"
          aria-label="Favorilere ekle"
          @click.stop="$emit('toggleFavorite', product.id)"
        >
          <AppIcon :name="isFavorite ? 'heart-filled' : 'heart'" :size="16" />
        </button>
        <button
          type="button"
          class="icon-circle"
          aria-label="Hızlı önizleme"
          @click.stop="$emit('quickView', product)"
        >
          <AppIcon name="eye" :size="16" />
        </button>
      </div>

      <NuxtLink :to="`/urun/${product.id}`" class="img-link">
        <img :src="product.image" :alt="product.name" loading="lazy">
      </NuxtLink>
    </div>

    <div class="card-content">
      <span class="brand-label">{{ product.brandName }}</span>
      <NuxtLink :to="`/urun/${product.id}`" class="product-title">{{ product.name }}</NuxtLink>
      <AppRating :rating="product.rating" :count="product.reviewCount" />
      <ProductPriceBox
        :price="product.price"
        :old-price="product.oldPrice"
        :discount-percent="0"
        size="md"
        class="mt-2"
      />
      <AppButton
        variant="primary"
        size="sm"
        block
        :disabled="!product.inStock"
        class="mt-2"
        @click="$emit('addToCart', product)"
      >
        <AppIcon name="cart" :size="15" />
        {{ product.inStock ? 'Sepete Ekle' : 'Stokta Yok' }}
      </AppButton>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.product-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}
.media-wrap {
  position: relative;
  background: var(--brand-bg);
  padding: 12px;
  aspect-ratio: 1 / 1;
}
.img-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}
.img-link img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.badge-stack {
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 2;
}
.hover-actions {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  z-index: 2;
}
.icon-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: #fff;
  color: var(--brand-navy);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.icon-circle:hover { border-color: var(--brand-primary); color: var(--brand-primary); }
.icon-circle.fav-active { color: var(--danger); border-color: #fecaca; background: #fef2f2; }

.card-content {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}
.brand-label { font-size: 0.75rem; font-weight: 700; color: var(--brand-primary); text-transform: uppercase; }
.product-title {
  font-size: 0.93rem;
  font-weight: 700;
  color: var(--brand-navy);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.7em;
}
.product-title:hover { color: var(--brand-primary); }
</style>
