<template>
  <div class="bg-navy-900/50 rounded-lg p-6 border border-navy-800">
    <h3 class="text-lg font-semibold text-white mb-4">Distribuição por Tipo de Alojamento</h3>
    <div ref="chartRef" class="h-96"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import * as echarts from 'echarts'
import { useDataStore } from '../../stores/useDataStore'

interface Props {
  filters?: any
}

defineProps<Props>()

const store = useDataStore()
const chartRef = ref<HTMLElement | null>(null)
let chartInstance: echarts.ECharts | null = null

const colors = ['#3B82F6', '#8B5CF6', '#06D6A0', '#FFB020']

const roomTypeData = computed(() => {
  const roomTypeCounts: Record<string, number> = {}

  store.filteredListings.forEach(listing => {
    const roomType = listing.room_type
    roomTypeCounts[roomType] = (roomTypeCounts[roomType] || 0) + 1
  })

  const total = store.filteredListings.length

  const typeMapping: Record<string, string> = {
    'Entire home/apt': 'Casa/Apartamento',
    'Private room': 'Quarto Privado',
    'Shared room': 'Quarto Partilhado',
    'Hotel room': 'Quarto de Hotel'
  }

  return Object.entries(roomTypeCounts).map(([type, count]) => ({
    name: typeMapping[type] || type,
    value: Math.round((count / total) * 100)
  }))
})

function updateChart() {
  if (!chartInstance) return

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: '#1a2332',
      borderColor: '#334e68',
      borderWidth: 1,
      textStyle: {
        color: '#F9FAFB'
      },
      formatter: '{a} <br/>{b}: {c}%'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      textStyle: {
        color: '#9CA3AF'
      }
    },
    series: [
      {
        name: 'Tipo de Alojamento',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '55%'],
        avoidLabelOverlap: false,
        label: {
          show: true,
          formatter: '{b}: {d}%',
          color: '#F9FAFB'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: true,
          lineStyle: {
            color: '#9CA3AF'
          }
        },
        data: roomTypeData.value.map((item, index) => ({
          value: item.value,
          name: item.name,
          itemStyle: {
            color: colors[index]
          }
        }))
      }
    ]
  }

  chartInstance.setOption(option)
}

onMounted(() => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    updateChart()

    const handleResize = () => {
      chartInstance?.resize()
    }
    window.addEventListener('resize', handleResize)
  }
})

watch(() => store.filteredListings, () => {
  updateChart()
}, { deep: true })

onUnmounted(() => {
  chartInstance?.dispose()
})
</script>