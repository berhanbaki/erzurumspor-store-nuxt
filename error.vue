<script setup lang="ts">
import type { NuxtError } from '#app'

interface Props {
  error: NuxtError
}

const props = defineProps<Props>()

const is404 = computed(() => props.error.statusCode === 404)

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="error-page">
    <div class="error-card card card-body">
      <AppBadge variant="danger">Hata {{ error.statusCode || 500 }}</AppBadge>
      <h1>{{ is404 ? 'Aradığınız sayfa bulunamadı' : 'Beklenmedik bir hata oluştu' }}</h1>
      <p class="text-muted">
        {{
          is404
            ? 'Bağlantı değişmiş veya sayfa kaldırılmış olabilir. Ana sayfadan alışverişe devam edebilirsiniz.'
            : error.message || 'Sunucu tarafında geçici bir sorun oluştu.'
        }}
      </p>
      <div class="flex justify-center gap-3 mt-6">
        <AppButton variant="primary" @click="goHome">Ana Sayfaya Dön</AppButton>
        <NuxtLink to="/arama">
          <AppButton variant="outline">Ürün Ara</AppButton>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--brand-bg);
}
.error-card { max-width: 500px; text-align: center; padding: 40px 28px; }
.error-card h1 { margin: 14px 0 8px; color: var(--brand-navy); }
</style>
