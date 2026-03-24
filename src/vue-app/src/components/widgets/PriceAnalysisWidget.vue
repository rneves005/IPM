<template>
  <div class="bg-navy-900/50 rounded-lg p-6 border border-navy-800">
    <div class="flex items-start justify-between mb-4">
      <div>
        <h3 class="text-lg font-semibold text-white">Análise de Preços por Bairro</h3>
        <p class="text-xs text-slate-400 mt-1">Preço médio e número de listagens por bairro</p>
      </div>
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
    legend: {
      data: ['Preço Médio (€)', 'Número de Listagens'],
      textStyle: {
        color: '#9CA3AF'
      },
      top: 10
    },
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
      },
      axisPointer: {
        type: 'shadow'
      },
      formatter: function(params: any) {
        let result = params[0].axisValue + '<br/>'
        params.forEach((param: any) => {
          if (param.seriesName === 'Preço Médio (€)') {
            result += param.marker + ' ' + param.seriesName + ': €' + param.value + '<br/>'
          } else {
            result += param.marker + ' ' + param.seriesName + ': ' + param.value + '<br/>'
          }
        })
        return result
      }
    },
    xAxis: {
      type: 'category',
      data: store.neighbourhoods.map(d => d.neighbourhood),
      axisLine: {
        lineStyle: {
          color: '#374151'
        }
      },
      axisLabel: {
        color: '#9CA3AF',
        rotate: 45
      }
    },
    yAxis: [
      {
        type: 'value',
        name: 'Preço Médio (€)',
        position: 'left',
        axisLine: {
          lineStyle: {
            color: '#10b981'
          }
        },
        axisLabel: {
          color: '#10b981',
          formatter: '€{value}'
        },
        splitLine: {
          lineStyle: {
            color: '#334e68',
            type: 'dashed'
          }
        }
      },
      {
        type: 'value',
        name: 'Nº Listagens',
        position: 'right',
        axisLine: {
          lineStyle: {
            color: '#3b82f6'
          }
        },
        axisLabel: {
          color: '#3b82f6'
        },
        splitLine: {
          show: false
        }
      }
    ],
    series: [
      {
        name: 'Preço Médio (€)',
        type: 'bar',
        yAxisIndex: 0,
        data: store.neighbourhoods.map(d => d.average_price),
        itemStyle: {
          color: '#10b981',
          borderRadius: [4, 4, 0, 0]
        }
      },
      {
        name: 'Número de Listagens',
        type: 'line',
        yAxisIndex: 1,
        data: store.neighbourhoods.map(d => d.listings_count),
        itemStyle: {
          color: '#3b82f6'
        },
        lineStyle: {
          color: '#3b82f6',
          width: 2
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
watch(() => store.neighbourhoods, () => {
  updateChart()
}, { deep: true })

onUnmounted(() => {
  chartInstance?.dispose()
})
</script>