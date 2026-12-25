<script setup lang="ts">
useSeoMeta({ title: '404 - Sayfa Bulunamadı' })
</script>

<template>
  <div class="container section">
    <EmptyState
      title="404 — Aradığınız Sayfa Bulunamadı"
      description="Girdiğiniz adres hatalı olabilir veya ilgili sayfa taşınmış olabilir. Ana sayfadan tüm kategorilere ulaşabilirsiniz."
      action-text="Ana Sayfaya Dön"
      action-to="/"
    />
  </div>
</template>
