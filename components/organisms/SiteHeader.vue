<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useCatalogStore } from '~/stores/catalog'
import { useFavoritesStore } from '~/stores/favorites'
import { useUiStore } from '~/stores/ui'
import { useDebounce } from '~/composables/useDebounce'
import { useProducts } from '~/composables/useProducts'
import type { SearchSuggestion } from '~/types'

const authStore = useAuthStore()
const cartStore = useCartStore()
const catalogStore = useCatalogStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const { fetchSuggestions } = useProducts()

const searchQuery = ref('')
const debouncedQuery = useDebounce(searchQuery, 260)
const suggestions = ref<SearchSuggestion[]>([])

watch(debouncedQuery, async (val) => {
  if (val.trim().length < 2) {
    suggestions.value = []
    return
  }
  try {
    suggestions.value = await fetchSuggestions(val)
  } catch {
    suggestions.value = []
  }
})

function onSearchSubmit() {
  const q = searchQuery.value.trim()
  if (!q) return
  suggestions.value = []
  void navigateTo({ path: '/arama', query: { q } })
}

function onSelectSuggestion(item: SearchSuggestion) {
  searchQuery.value = ''
  suggestions.value = []
  void navigateTo(`/urun/${item.id}`)
}

const navLinks = [
  { label: 'Maç Formaları', to: '/kategori/mac-formalari' },
  { label: 'Taraftar Formaları', to: '/kategori/taraftar-formalari' },
  { label: 'Erkek', to: '/kategori/erkek' },
  { label: 'Kadın', to: '/kategori/kadin' },
  { label: 'Çocuk', to: '/kategori/cocuk' },
  { label: 'T-Shirt', to: '/kategori/t-shirt' },
  { label: 'Sweatshirt', to: '/kategori/sweatshirt' },
  { label: 'Mont-Yelek', to: '/kategori/mont-yelek' },
  { label: 'Kışlık', to: '/kategori/kislik-urunler' },
  { label: 'Aksesuar', to: '/kategori/aksesuar' },
  { label: 'Markalar', to: '/markalar' },
  { label: 'Kampanyalar', to: '/kampanyalar' },
]

onMounted(() => {
  void catalogStore.fetchInitialCatalog()
})
</script>

<template>
  <header class="site-header">
    <div class="top-announcement">
      <div class="container flex items-center justify-between gap-2">
        <span>1.500 TL ve üzeri siparişlerde <strong>ÜCRETSİZ KARGO</strong> • Kupon: <strong>DADAS10</strong></span>
        <div class="top-links">
          <NuxtLink to="/sayfa/hakkimizda">Hakkımızda</NuxtLink>
          <NuxtLink to="/sayfa/sss">Yardım / SSS</NuxtLink>
          <NuxtLink to="/sayfa/iletisim">İletişim</NuxtLink>
        </div>
      </div>
    </div>

    <div class="main-bar">
      <div class="container main-bar-inner">
        <button
          type="button"
          class="mobile-menu-btn"
          aria-label="Menüyü aç"
          @click="uiStore.toggleMobileMenu()"
        >
          <AppIcon name="menu" :size="22" />
        </button>

        <NuxtLink to="/" class="brand-logo">
          <img src="/images/logo-emblem.svg" alt="Dadaş Store Amblem" width="42" height="42">
          <div>
            <span class="brand-title">DADAŞ STORE</span>
            <span class="brand-sub">Mavi-Beyaz Taraftar Mağazası</span>
          </div>
        </NuxtLink>

        <div class="header-search">
          <SearchBar
            v-model="searchQuery"
            :suggestions="suggestions"
            @submit="onSearchSubmit"
            @select-suggestion="onSelectSuggestion"
          />
        </div>

        <div class="header-actions">
          <ClientOnly>
            <NuxtLink v-if="authStore.isAuthenticated" to="/hesabim" class="action-btn">
              <AppIcon name="user" :size="20" />
              <span class="action-label">{{ authStore.user?.displayName.split(' ')[0] }}</span>
            </NuxtLink>
            <button v-else type="button" class="action-btn" @click="uiStore.openAuthModal('login')">
              <AppIcon name="user" :size="20" />
              <span class="action-label">Giriş Yap</span>
            </button>

            <NuxtLink to="/hesabim/favorilerim" class="action-btn">
              <span class="icon-badge-wrap">
                <AppIcon name="heart" :size="20" />
                <span v-if="favoritesStore.count > 0" class="count-dot">{{ favoritesStore.count }}</span>
              </span>
              <span class="action-label">Favoriler</span>
            </NuxtLink>

            <button type="button" class="action-btn cart-trigger" @click="uiStore.openMiniCart()">
              <span class="icon-badge-wrap">
                <AppIcon name="cart" :size="20" />
                <span v-if="cartStore.itemCount > 0" class="count-dot">{{ cartStore.itemCount }}</span>
              </span>
              <span class="action-label">Sepetim</span>
            </button>

            <template #fallback>
              <NuxtLink to="/giris" class="action-btn">
                <AppIcon name="user" :size="20" />
                <span class="action-label">Giriş Yap</span>
              </NuxtLink>
              <NuxtLink to="/sepet" class="action-btn cart-trigger">
                <AppIcon name="cart" :size="20" />
                <span class="action-label">Sepetim</span>
              </NuxtLink>
            </template>
          </ClientOnly>
        </div>
      </div>
    </div>

    <nav class="category-nav" aria-label="Ana kategoriler">
      <div class="container nav-scroll">
        <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to" class="nav-item">
          {{ link.label }}
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 500;
  background: #fff;
  box-shadow: var(--shadow-sm);
}
.top-announcement {
  background: var(--brand-navy);
  color: #e2e8f0;
  font-size: 0.78rem;
  padding: 7px 0;
}
.top-links { display: flex; gap: 14px; }
.top-links a:hover { color: var(--brand-sky); }

.main-bar { padding: 12px 0; border-bottom: 1px solid var(--border); }
.main-bar-inner {
  display: flex;
  align-items: center;
  gap: 18px;
}
.mobile-menu-btn {
  display: none;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 7px;
  color: var(--brand-navy);
  cursor: pointer;
}
.brand-logo { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
.brand-title { display: block; font-size: 1.15rem; font-weight: 900; color: var(--brand-navy); letter-spacing: 0.03em; line-height: 1.1; }
.brand-sub { display: block; font-size: 0.72rem; color: var(--brand-primary); font-weight: 600; }

.header-search { flex: 1; max-width: 540px; }
.header-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: transparent;
  color: var(--brand-navy);
  font-weight: 600;
  font-size: 0.88rem;
  cursor: pointer;
}
.action-btn:hover { background: var(--brand-bg); color: var(--brand-primary); }
.cart-trigger { background: #eff6ff; border-color: #bfdbfe; color: var(--brand-primary-dark); }
.icon-badge-wrap { position: relative; display: inline-flex; }
.count-dot {
  position: absolute;
  top: -7px;
  right: -8px;
  min-width: 18px;
  height: 18px;
  border-radius: 999px;
  background: var(--danger);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
}

.category-nav { background: var(--brand-primary); color: #fff; }
.nav-scroll {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
}
.nav-scroll::-webkit-scrollbar { display: none; }
.nav-item {
  padding: 11px 12px;
  font-size: 0.84rem;
  font-weight: 700;
  white-space: nowrap;
  transition: background-color 0.16s ease;
}
.nav-item:hover, .nav-item.router-link-active { background: var(--brand-primary-dark); }

@media (max-width: 1024px) {
  .mobile-menu-btn { display: inline-flex; }
  .category-nav { display: none; }
  .action-label { display: none; }
}
@media (max-width: 768px) {
  .top-links { display: none; }
  .main-bar-inner { flex-wrap: wrap; gap: 10px; }
  .header-search { order: 3; flex: 1 0 100%; max-width: 100%; }
}
</style>
