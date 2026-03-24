<template>
  <div class="bg-navy-900/50 rounded-lg p-6 border border-navy-800">
    <div class="mb-4">
      <h3 class="text-lg font-semibold text-white">Evolução Temporal</h3>
      <p class="text-xs text-slate-400 mt-1">Análise da evolução de listagens e preços ao longo do tempo</p>
    </div>
    <div ref="chartRef" class="h-96"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { useDataStore } from '../../stores/useDataStore'

interface Props {
  filters?: any
}

defineProps<Props>()

const store = useDataStore()
const chartRef = ref<HTMLElement | null>(null)
let chartInstance: echarts.ECharts | null = null

function updateChart() {
  if (!chartInstance) return

  const option = {
    backgroundColor: 'transparent',
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#1a2332',
      borderColor: '#334e68',
      borderWidth: 1,
      textStyle: {
        color: '#F9FAFB'
      }
    },
    legend: {
      data: ['Número de Listagens', 'Preço Médio (€)'],
      textStyle: {
        color: '#9CA3AF'
      },
      top: 10
    },
    xAxis: {
      type: 'category',
      data: store.timeseries.map(d => d.date),
      axisLine: {
        lineStyle: {
          color: '#334e68'
        }
      },
      axisLabel: {
        color: '#829ab1'
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#334e68'
        }
      },
      axisLabel: {
        color: '#829ab1'
      },
      splitLine: {
        lineStyle: {
          color: '#334e68',
          type: 'dashed'
        }
      }
    },
    series: [
      {
        name: 'Número de Listagens',
        type: 'line',
        data: store.timeseries.map(d => d.listings_count),
        smooth: true,
        lineStyle: {
          color: '#3B82F6',
          width: 2
        },
        itemStyle: {
          color: '#3B82F6'
        }
      },
      {
        name: 'Preço Médio (€)',
        type: 'line',
        data: store.timeseries.map(d => d.average_price),
        smooth: true,
        lineStyle: {
          color: '#8B5CF6',
          width: 2
        },
        itemStyle: {
          color: '#8B5CF6'
        }
      }
    ]
  }

  chartInstance.setOption(option)
}

onMounted(() => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    updateChart()

    // Responsive resize
    const handleResize = () => {
      chartInstance?.resize()
    }
    window.addEventListener('resize', handleResize)
  }
})

// Watch for data changes
watch(() => store.timeseries, () => {
  updateChart()
}, { deep: true })

// Watch specifically for month filter changes
watch(() => store.filters.monthsRange, () => {
  updateChart()
})

onUnmounted(() => {
  chartInstance?.dispose()
})
</script>