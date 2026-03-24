<template>
  <section class="space-y-4">
    <div class="flex items-center justify-between">
      <div class="grid grid-cols-3 gap-4 w-full">
        <StatCard title="Total de Listagens" :value="dataStore.totalListings">
          <template #meta>
            <span :class="dataStore.listingsDeltaPercent > 0 ? 'text-green-400' : 'text-red-400'">{{ dataStore.listingsDeltaPercent }}%</span>
          </template>
          <template #icon>
            <Icon name="listings" class="w-5 h-5 text-slate-200" />
          </template>
        </StatCard>

        <StatCard title="Taxa de Ocupação" :value="(dataStore.avgOccupancyRate * 100) + '%'">
          <template #meta>
            <span :class="dataStore.occupancyDeltaPercent > 0 ? 'text-green-400' : 'text-red-400'">{{ dataStore.occupancyDeltaPercent }}%</span>
          </template>
          <template #icon>
            <Icon name="occupancy" class="w-5 h-5 text-slate-200" />
          </template>
        </StatCard>

        <StatCard title="Preço Médio" :value="'€' + dataStore.averagePrice">
          <template #meta>
            <span :class="dataStore.priceDeltaPercent > 0 ? 'text-green-400' : 'text-red-400'">{{ dataStore.priceDeltaPercent }}%</span>
          </template>
          <template #icon>
            <Icon name="price" class="w-5 h-5 text-slate-200" />
          </template>
        </StatCard>
      </div>
      <div class="ml-4">
        <button @click="showSelector = !showSelector" class="px-3 py-1 bg-indigo-600 text-white rounded">Selecionar widgets</button>
      </div>
    </div>

    <div v-if="showSelector" class="mt-4">
      <WidgetSelector @close="showSelector=false" />
    </div>

    <div class="grid grid-cols-2 gap-4">
      <div class="bg-slate-900 rounded shadow p-4 border border-slate-800">
        <h3 class="font-semibold mb-2 text-slate-100">Série Temporal</h3>
        <div id="time-series" style="height: 300px"></div>
      </div>
      <div class="bg-slate-900 rounded shadow p-4 border border-slate-800">
        <h3 class="font-semibold mb-2 text-slate-100">Mapa de Zonas</h3>
        <div id="map" style="height: 300px"></div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 mt-4">
      <div v-for="widgetId in dataStore.activeWidgets" :key="widgetId" class="">
        <component :is="componentMap[widgetId]" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import StatCard from './StatCard.vue'
import WidgetSelector from './WidgetSelector.vue'
import Icon from './Icon.vue'
import { onMounted, watch, ref } from 'vue'
import * as echarts from 'echarts'
import L from 'leaflet'
import { useDataStore } from '../stores/useDataStore'

import CityComparisonWidget from './widgets/CityComparisonWidget.vue'
import AvailabilityPatternsWidget from './widgets/AvailabilityPatternsWidget.vue'
import RegulatoryAlertsWidget from './widgets/RegulatoryAlertsWidget.vue'
import OverviewStatsWidget from './widgets/OverviewStatsWidget.vue'
import TimeSeriesWidget from './widgets/TimeSeriesWidget.vue'
import NeighbourhoodImpactWidget from './widgets/NeighbourhoodImpactWidget.vue'
import RoomDistributionWidget from './widgets/RoomDistributionWidget.vue'
import SocialImpactWidget from './widgets/SocialImpactWidget.vue'
import PriceAnalysisWidget from './widgets/PriceAnalysisWidget.vue'
import KeyInsightsWidget from './widgets/KeyInsightsWidget.vue'

const dataStore = useDataStore()
const showSelector = ref(false)

const componentMap: Record<string, any> = {
  overview_stats: OverviewStatsWidget,
  time_series: TimeSeriesWidget,
  neighbourhood_impact: NeighbourhoodImpactWidget,
  room_distribution: RoomDistributionWidget,
  social_impact: SocialImpactWidget,
  price_analysis: PriceAnalysisWidget,
  availability_patterns: AvailabilityPatternsWidget,
  regulatory_alerts: RegulatoryAlertsWidget,
  city_comparison: CityComparisonWidget,
  key_insights: KeyInsightsWidget
}

let map: L.Map
let markers: L.LayerGroup

onMounted(() => {
  // Time series chart (dark theme)
  const ts = echarts.init(document.getElementById('time-series') as HTMLDivElement)
  const dates = dataStore.timeseries.map(t => t.date)
  const prices = dataStore.timeseries.map(t => t.average_price)
  ts.setOption({
    backgroundColor: 'transparent',
    color: ['#60a5fa', '#a78bfa'],
    textStyle: { color: '#cbd5e1' },
    grid: { left: 50, right: 20, bottom: 40, top: 20 },
    xAxis: { type: 'category', data: dates, axisLine: { lineStyle: { color: '#334155' } }, axisLabel: { color: '#94a3b8' } },
    yAxis: { type: 'value', axisLine: { lineStyle: { color: '#334155' } }, splitLine: { lineStyle: { color: '#1f2937' } }, axisLabel: { color: '#94a3b8' } },
    series: [{ data: prices, type: 'line', smooth: true, symbol: 'circle', areaStyle: { color: 'rgba(59,130,246,0.06)' }, lineStyle: { width: 2 } }],
    animationDuration: 800
  })

  // Map
  const mapEl = document.getElementById('map') as HTMLDivElement
  map = L.map(mapEl).setView([41.15, -8.61], 12)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map)

  markers = L.layerGroup().addTo(map)
  updateMarkers()
})

watch(() => dataStore.filteredListings, () => {
  updateMarkers()
}, { deep: true })

function updateMarkers() {
  if (!markers) return
  markers.clearLayers()
  dataStore.filteredListings.forEach((l: any) => {
    L.circleMarker([l.latitude, l.longitude], { radius: 6, color: '#7C3AED' }).addTo(markers)
  })
}
</script>
