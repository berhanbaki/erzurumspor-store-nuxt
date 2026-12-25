<script setup lang="ts">
// Template katmanı: yalnızca sayfa iskeleti ve slot sağlar
</script>

<template>
  <div class="layout-default">
    <SiteHeader />
    <main class="main-slot">
      <slot />
    </main>
    <SiteFooter />
    <ClientOnly>
      <MiniCartDrawer />
      <MobileMenuDrawer />
      <AuthModal />
      <QuickViewModal />
      <AddressFormModal />
      <ToastContainer />
    </ClientOnly>
  </div>
</template>

<style scoped>
.layout-default { min-height: 100vh; display: flex; flex-direction: column; }
.main-slot { flex: 1; }
</style>
