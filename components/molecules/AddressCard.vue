<script setup lang="ts">
import type { Address } from '~/types'

interface Props {
  address: Address
  selected?: boolean
  selectable?: boolean
}

withDefaults(defineProps<Props>(), {
  selected: false,
  selectable: false,
})

defineEmits<{
  select: [address: Address]
  edit: [address: Address]
  delete: [id: string]
}>()
</script>

<template>
  <div
    class="address-card card card-body"
    :class="{ selected, selectable }"
    @click="selectable ? $emit('select', address) : undefined"
  >
    <div class="flex items-center justify-between gap-2 mb-2">
      <div class="flex items-center gap-2">
        <AppIcon name="map-pin" :size="16" class="text-primary" />
        <strong>{{ address.title }}</strong>
        <AppBadge v-if="address.isDefault" variant="primary">Varsayılan</AppBadge>
      </div>
      <div class="flex gap-1" @click.stop>
        <AppButton variant="ghost" size="sm" @click="$emit('edit', address)">Düzenle</AppButton>
        <AppButton variant="ghost" size="sm" @click="$emit('delete', address.id)">
          <AppIcon name="trash" :size="15" />
        </AppButton>
      </div>
    </div>
    <p class="addr-line"><strong>{{ address.fullName }}</strong> • {{ address.phone }}</p>
    <p class="addr-line text-muted">{{ address.fullAddress }}</p>
    <p class="addr-line text-muted">{{ address.district }} / {{ address.city }} ({{ address.postalCode }})</p>
  </div>
</template>

<style scoped>
.address-card { transition: border-color 0.16s ease; }
.address-card.selectable { cursor: pointer; }
.address-card.selected { border: 2px solid var(--brand-primary); background: #f8fbff; }
.addr-line { margin: 3px 0; font-size: 0.9rem; }
</style>
