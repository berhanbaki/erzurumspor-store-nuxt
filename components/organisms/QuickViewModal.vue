<script setup lang="ts">
import { useCart } from '~/composables/useCart'
import { useUiStore } from '~/stores/ui'

const uiStore = useUiStore()
const { addToCart } = useCart()

const selectedSize = ref('')
const qty = ref(1)

watch(
  () => uiStore.quickViewProduct,
  (prd) => {
    if (prd) {
      selectedSize.value = prd.sizes[0] ?? 'Standart'
      qty.value = 1
    }
  }
)

function handleAdd() {
  const prd = uiStore.quickViewProduct
  if (!prd) return
  addToCart(prd, selectedSize.value, qty.value, true)
  uiStore.closeQuickView()
}
</script>

<template>
  <Teleport to="body">
    <div v-if="uiStore.quickViewProduct" class="backdrop" @click.self="uiStore.closeQuickView()">
      <div class="modal-panel wide">
        <div class="flex justify-between items-center mb-4">
          <AppBadge variant="primary">Hızlı Önizleme</AppBadge>
          <AppButton variant="ghost" size="sm" @click="uiStore.closeQuickView()">
            <AppIcon name="close" :size="18" />
          </AppButton>
        </div>

        <div class="grid-2">
          <div class="qv-img-box">
            <img :src="uiStore.quickViewProduct.image" :alt="uiStore.quickViewProduct.name">
          </div>
          <div>
            <span class="text-xs font-bold text-primary">{{ uiStore.quickViewProduct.brandName }}</span>
            <h2 style="margin: 6px 0 10px; color: var(--brand-navy); font-size: 1.3rem;">
              {{ uiStore.quickViewProduct.name }}
            </h2>
            <AppRating :rating="uiStore.quickViewProduct.rating" :count="uiStore.quickViewProduct.reviewCount" />
            <ProductPriceBox
              :price="uiStore.quickViewProduct.price"
              :old-price="uiStore.quickViewProduct.oldPrice"
              :discount-percent="uiStore.quickViewProduct.discountPercent"
              size="lg"
              class="mt-4"
            />
            <p class="text-muted text-sm mt-4">{{ uiStore.quickViewProduct.shortDescription }}</p>

            <div class="mt-4">
              <div class="text-sm font-bold mb-2">Beden Seçimi</div>
              <SizeSelector v-model="selectedSize" :sizes="uiStore.quickViewProduct.sizes" />
            </div>

            <div class="flex items-center gap-3 mt-6">
              <QuantitySelector v-model="qty" :max="Math.max(1, uiStore.quickViewProduct.stock)" />
              <AppButton
                variant="primary"
                block
                :disabled="!uiStore.quickViewProduct.inStock"
                @click="handleAdd"
              >
                {{ uiStore.quickViewProduct.inStock ? 'Sepete Ekle' : 'Stokta Yok' }}
              </AppButton>
            </div>

            <NuxtLink
              :to="`/urun/${uiStore.quickViewProduct.id}`"
              class="block mt-4 text-sm font-bold text-primary"
              @click="uiStore.closeQuickView()"
            >
              Tüm ürün detaylarını gör →
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.qv-img-box {
  background: var(--brand-bg);
  border-radius: var(--radius-md);
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.block { display: block; }
</style>
