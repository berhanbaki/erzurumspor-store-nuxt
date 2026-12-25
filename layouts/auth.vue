<script setup lang="ts">
// Sade kimlik doğrulama yerleşimi
</script>

<template>
  <div class="layout-auth">
    <header class="auth-header">
      <NuxtLink to="/" class="flex items-center gap-2">
        <img src="/images/logo-emblem.svg" alt="Dadaş Store" width="38" height="38">
        <strong style="color: #fff; font-size: 1.15rem;">DADAŞ STORE</strong>
      </NuxtLink>
      <NuxtLink to="/" class="back-home">Mağazaya Dön →</NuxtLink>
    </header>
    <main class="auth-main">
      <slot />
    </main>
    <ClientOnly>
      <ToastContainer />
    </ClientOnly>
  </div>
</template>

<style scoped>
.layout-auth {
  min-height: 100vh;
  background: linear-gradient(155deg, var(--brand-navy) 0%, var(--brand-primary) 100%);
  display: flex;
  flex-direction: column;
}
.auth-header {
  padding: 18px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.back-home { color: #e0f2fe; font-size: 0.9rem; font-weight: 600; }
.auth-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px 48px;
}
</style>
