<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <StatCard
      title="Total de Listagens"
      :value="store.totalListings.toLocaleString('pt-PT')"
      icon="home"
      variant="blue"
      :trend="{ value: store.listingsDeltaPercent, positive: store.listingsDeltaPercent > 0 }"
    />
    <StatCard
      title="Preço Médio"
      :value="`€${store.averagePrice}`"
      icon="dollar-sign"
      variant="green"
      :trend="{ value: store.priceDeltaPercent, positive: store.priceDeltaPercent > 0 }"
    />
    <StatCard
      title="Taxa de Ocupação"
      :value="`${Math.round(store.avgOccupancyRate * 100)}%`"
      icon="trending-up"
      variant="purple"
      :trend="{ value: store.occupancyDeltaPercent, positive: store.occupancyDeltaPercent > 0 }"
    />
    <StatCard
      title="Bairros Ativos"
      :value="store.neighbourhoods.length"
      icon="map-pin"
      variant="orange"
      :trend="{ value: 0, positive: true }"
    />
  </div>
</template>

<script setup lang="ts">
import StatCard from '../StatCard.vue'
import { useDataStore } from '../../stores/useDataStore'

interface Props {
  filters?: any
}

defineProps<Props>()

const store = useDataStore()
</script>