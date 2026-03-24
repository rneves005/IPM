<template>
  <div class="bg-navy-900/50 rounded-lg shadow-lg p-6 border border-navy-800" role="region" aria-label="Comparação entre Cidades">
    <h3 class="text-lg font-semibold mb-4 text-white">Comparação Internacional</h3>
    <div ref="chartEl" style="height: 240px"></div>
    <div class="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
      <div v-for="c in comparisonData" :key="c.city" class="p-4 bg-navy-800/50 rounded-lg border border-navy-700 hover:border-navy-600 transition-all">
        <p class="text-sm font-semibold text-slate-200">{{ c.city }}</p>
        <p class="text-2xl font-bold text-blue-400 mt-1">{{ c.ratio }}%</p>
        <p class="text-xs text-slate-400 mt-1">Impacto: {{ c.impact }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue'
import * as echarts from 'echarts'
import { useDataStore } from '../../stores/useDataStore'

const store = useDataStore()
const chartEl = ref<HTMLDivElement | null>(null)
let chartInstance: echarts.ECharts | null = null

const comparisonData = computed(() => {
  const cityCounts: Record<string, number> = {}

  store.filteredListings.forEach(listing => {
    const city = listing.city
    cityCounts[city] = (cityCounts[city] || 0) + 1
  })

  const cities = Object.keys(cityCounts).sort((a, b) => cityCounts[b] - cityCounts[a])

  const getImpact = (count: number) => {
    if (count > 10000) return 'Crítico'
    if (count > 5000) return 'Alto'
    if (count > 2000) return 'Médio'
    return 'Baixo'
  }

  return cities.map(city => ({
    city,
    ratio: Math.round((cityCounts[city] / store.filteredListings.length) * 1000) / 10,
    impact: getImpact(cityCounts[city])
  }))
})

function updateChart() {
  if (!chartInstance) return

  chartInstance.setOption({
    backgroundColor: 'transparent',
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: comparisonData.value.map(c => c.city),
      axisLine: { lineStyle: { color: '#334e68' } },
      axisLabel: { color: '#829ab1' }
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#334e68' } },
      axisLabel: { color: '#829ab1', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#334e68', type: 'dashed' } }
    },
    tooltip: {
      backgroundColor: '#1a2332',
      borderColor: '#334e68',
      borderWidth: 1,
      textStyle: { color: '#fff' },
      formatter: '{b}: {c}%'
    },
    series: [{
      data: comparisonData.value.map(c => c.ratio),
      type: 'bar',
      itemStyle: { color: '#3b82f6', borderRadius: [4, 4, 0, 0] },
      barWidth: '60%'
    }]
  })
}

onMounted(() => {
  if (!chartEl.value) return
  chartInstance = echarts.init(chartEl.value)
  updateChart()
})

watch(() => store.filteredListings, () => {
  updateChart()
}, { deep: true })
</script>
