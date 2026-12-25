<script setup lang="ts">
import type { Banner } from '~/types'

interface Props {
  banners: Banner[]
}

const props = defineProps<Props>()
const current = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

function next() {
  if (props.banners.length === 0) return
  current.value = (current.value + 1) % props.banners.length
}

function prev() {
  if (props.banners.length === 0) return
  current.value = (current.value - 1 + props.banners.length) % props.banners.length
}

onMounted(() => {
  timer = setInterval(next, 5500)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <section v-if="banners.length > 0" class="hero-carousel">
    <div class="hero-slide" :style="{ backgroundImage: `url(${banners[current].image})` }">
      <div class="hero-overlay">
        <div class="hero-content">
          <AppBadge variant="primary">{{ banners[current].badge }}</AppBadge>
          <h1>{{ banners[current].title }}</h1>
          <p>{{ banners[current].subtitle }}</p>
          <NuxtLink :to="banners[current].ctaLink">
            <AppButton variant="primary" size="lg">{{ banners[current].ctaText }}</AppButton>
          </NuxtLink>
        </div>
      </div>

      <button type="button" class="hero-arrow left" aria-label="Önceki slayt" @click="prev">
        <AppIcon name="chevron-left" :size="22" />
      </button>
      <button type="button" class="hero-arrow right" aria-label="Sonraki slayt" @click="next">
        <AppIcon name="chevron-right" :size="22" />
      </button>

      <div class="hero-dots">
        <button
          v-for="(bn, idx) in banners"
          :key="bn.id"
          type="button"
          class="dot"
          :class="{ active: idx === current }"
          :aria-label="`Slayt ${idx + 1}`"
          @click="current = idx"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-carousel { margin-top: 18px; }
.hero-slide {
  position: relative;
  min-height: 360px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background-color: var(--brand-navy);
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
}
.hero-overlay {
  width: 100%;
  min-height: 360px;
  padding: 48px 64px;
  background: linear-gradient(95deg, rgba(10, 25, 47, 0.88) 0%, rgba(0, 87, 184, 0.48) 100%);
  display: flex;
  align-items: center;
}
.hero-content { max-width: 600px; color: #fff; }
.hero-content h1 { margin: 14px 0 10px; font-size: 2.2rem; line-height: 1.18; font-weight: 900; }
.hero-content p { margin: 0 0 22px; color: #e2e8f0; font-size: 1.05rem; }

.hero-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(10, 25, 47, 0.55);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.hero-arrow.left { left: 16px; }
.hero-arrow.right { right: 16px; }

.hero-dots {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  border: 0;
  background: rgba(255, 255, 255, 0.45);
  cursor: pointer;
  padding: 0;
}
.dot.active { width: 28px; background: #fff; }

@media (max-width: 768px) {
  .hero-slide, .hero-overlay { min-height: 280px; }
  .hero-overlay { padding: 28px 20px 44px; }
  .hero-content h1 { font-size: 1.45rem; }
  .hero-content p { font-size: 0.92rem; }
  .hero-arrow { display: none; }
}
</style>
