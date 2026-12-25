<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const auth = useAuth()
const route = useRoute()

const menuItems = [
  { label: 'Profilim', to: '/hesabim' },
  { label: 'Siparişlerim', to: '/hesabim/siparislerim' },
  { label: 'Adreslerim', to: '/hesabim/adreslerim' },
  { label: 'Favorilerim', to: '/hesabim/favorilerim' },
  { label: 'Yorumlarım', to: '/hesabim/yorumlarim' },
]
</script>

<template>
  <div class="layout-account">
    <SiteHeader />
    <main class="container section">
      <div class="account-layout">
        <aside class="card card-body account-sidebar">
          <div class="flex items-center gap-3 mb-4">
            <AppAvatar :name="auth.user.value?.displayName || 'Üye'" :size="44" />
            <div>
              <div class="font-bold">{{ auth.user.value?.displayName || 'Hesabım' }}</div>
              <div class="text-xs text-muted">{{ auth.user.value?.email }}</div>
            </div>
          </div>
          <AppDivider spacing="12px" />
          <nav class="acc-nav">
            <NuxtLink
              v-for="item in menuItems"
              :key="item.to"
              :to="item.to"
              class="acc-link"
              :class="{ active: route.path === item.to || (item.to !== '/hesabim' && route.path.startsWith(item.to)) }"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>
          <AppDivider spacing="14px" />
          <AppButton variant="outline" block size="sm" @click="auth.logoutWithFeedback()">
            Çıkış Yap
          </AppButton>
        </aside>

        <section class="account-content">
          <slot />
        </section>
      </div>
    </main>
    <SiteFooter />
    <ClientOnly>
      <MiniCartDrawer />
      <MobileMenuDrawer />
      <AddressFormModal />
      <ToastContainer />
    </ClientOnly>
  </div>
</template>

<style scoped>
.layout-account { min-height: 100vh; display: flex; flex-direction: column; }
.acc-nav { display: flex; flex-direction: column; gap: 4px; }
.acc-link {
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  font-weight: 600;
  color: var(--brand-navy);
  font-size: 0.92rem;
}
.acc-link:hover { background: var(--brand-bg); }
.acc-link.active { background: var(--brand-primary); color: #fff; }
</style>
