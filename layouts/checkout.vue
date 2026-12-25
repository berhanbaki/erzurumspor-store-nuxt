<script setup lang="ts">
// Ödeme adımları için dikkat dağıtmayan güvenli yerleşim
</script>

<template>
  <div class="layout-checkout">
    <header class="checkout-head">
      <div class="container flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-2">
          <img src="/images/logo-emblem.svg" alt="Dadaş Store" width="34" height="34">
          <strong style="color: var(--brand-navy);">DADAŞ STORE</strong>
        </NuxtLink>
        <div class="flex items-center gap-2 text-sm text-success font-bold">
          <AppIcon name="shield" :size="18" />
          <span>256-Bit Güvenli Ödeme Simülasyonu</span>
        </div>
      </div>
    </header>
    <main class="checkout-main container">
      <slot />
    </main>
    <ClientOnly>
      <AddressFormModal />
      <ToastContainer />
    </ClientOnly>
  </div>
</template>

<style scoped>
.layout-checkout { min-height: 100vh; background: var(--brand-bg); }
.checkout-head {
  background: #fff;
  border-bottom: 1px solid var(--border);
  padding: 14px 0;
}
.checkout-main { padding: 28px 20px 56px; }
</style>
