<script setup lang="ts">
import { useCatalogStore } from '~/stores/catalog'
import { useUiStore } from '~/stores/ui'

const uiStore = useUiStore()
const catalogStore = useCatalogStore()

function navigate(path: string) {
  uiStore.closeMobileMenu()
  void navigateTo(path)
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="uiStore.isMobileMenuOpen"
      class="drawer-backdrop left"
      @click.self="uiStore.closeMobileMenu()"
    >
      <div class="drawer-panel">
        <div class="drawer-head">
          <strong>Dadaş Store Menü</strong>
          <AppButton variant="ghost" size="sm" aria-label="Menüyü kapat" @click="uiStore.closeMobileMenu()">
            <AppIcon name="close" :size="18" />
          </AppButton>
        </div>

        <nav class="mobile-nav-list">
          <button type="button" class="m-link" @click="navigate('/')">Ana Sayfa</button>
          <button type="button" class="m-link" @click="navigate('/kampanyalar')">Kampanyalar</button>
          <button type="button" class="m-link" @click="navigate('/markalar')">Markalar</button>
          <AppDivider spacing="8px" />
          <div class="m-section-title">Kategoriler</div>
          <button
            v-for="cat in catalogStore.categories"
            :key="cat.slug"
            type="button"
            class="m-link"
            @click="navigate(`/kategori/${cat.slug}`)"
          >
            {{ cat.name }}
          </button>
          <AppDivider spacing="8px" />
          <div class="m-section-title">Kurumsal</div>
          <button type="button" class="m-link" @click="navigate('/sayfa/hakkimizda')">Hakkımızda</button>
          <button type="button" class="m-link" @click="navigate('/sayfa/sss')">SSS / Yardım</button>
          <button type="button" class="m-link" @click="navigate('/sayfa/iletisim')">İletişim</button>
        </nav>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.drawer-head {
  padding: 16px 20px;
  background: var(--brand-navy);
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.mobile-nav-list {
  display: flex;
  flex-direction: column;
  padding: 12px;
  overflow-y: auto;
  flex: 1;
}
.m-section-title {
  padding: 8px 12px 4px;
  font-size: 0.74rem;
  font-weight: 800;
  color: var(--text-muted);
  text-transform: uppercase;
}
.m-link {
  text-align: left;
  padding: 10px 12px;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--brand-navy);
  font-weight: 600;
  cursor: pointer;
}
.m-link:hover { background: var(--brand-bg); color: var(--brand-primary); }
</style>
