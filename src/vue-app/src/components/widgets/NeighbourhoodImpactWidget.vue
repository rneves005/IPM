<template>
  <div class="bg-gray-800 rounded-lg p-6">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-white">Impacto por Bairro</h3>
      <span class="text-sm text-gray-400">
        Listagens vs. Alta Disponibilidade (+300 dias/ano)
      </span>
    </div>
    <div ref="chartRef" class="h-96"></div>
    <div class="mt-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
      <p class="text-sm text-gray-300">
        <span class="font-semibold text-red-400">Alta disponibilidade</span> indica propriedades disponíveis mais de 300 dias por ano,
        sugerindo uso comercial permanente em vez de partilha ocasional de habitação.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

interface Props {
  filters?: any
}

defineProps<Props>()

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: echarts.ECharts | null = null

// Mock data - idealmente virá do store
const mockNeighbourhoodData = [
  {
    neighbourhood: "Baixa",
    listings_count: 245,
    average_price: 78,
    high_availability_count: 165
  },
  {
    neighbourhood: "Cedofeita",
    listings_count: 189,
    average_price: 65,
    high_availability_count: 87
  },
  {
    neighbourhood: "Foz do Douro",
    listings_count: 156,
    average_price: 105,
    high_availability_count: 98
  },
  {
    neighbourhood: "Campanhã",
    listings_count: 98,
    average_price: 55,
    high_availability_count: 45
  }
]

onMounted(() => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)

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
        backgroundColor: '#1F2937',
        borderColor: '#374151',
        borderWidth: 1,
        textStyle: {
          color: '#F9FAFB'
        },
        axisPointer: {
          type: 'shadow'
        }
      },
      legend: {
        data: ['Total de Listagens', 'Alta Disponibilidade (Crítico)'],
        textStyle: {
          color: '#9CA3AF'
        },
        top: 10
      },
      xAxis: {
        type: 'category',
        data: mockNeighbourhoodData.map(d => d.neighbourhood),
        axisLine: {
          lineStyle: {
            color: '#374151'
          }
        },
        axisLabel: {
          color: '#9CA3AF'
        }
      },
      yAxis: {
        type: 'value',
        axisLine: {
          lineStyle: {
            color: '#374151'
          }
        },
        axisLabel: {
          color: '#9CA3AF'
        },
        splitLine: {
          lineStyle: {
            color: '#374151',
            type: 'dashed'
          }
        }
      },
      series: [
        {
          name: 'Total de Listagens',
          type: 'bar',
          data: mockNeighbourhoodData.map(d => d.listings_count),
          itemStyle: {
            color: '#3B82F6',
            borderRadius: [4, 4, 0, 0]
          }
        },
        {
          name: 'Alta Disponibilidade (Crítico)',
          type: 'bar',
          data: mockNeighbourhoodData.map(d => d.high_availability_count),
          itemStyle: {
            color: '#EF4444',
            borderRadius: [4, 4, 0, 0]
          }
        }
      ]
    }

    chartInstance.setOption(option)

    // Responsive resize
    const handleResize = () => {
      chartInstance?.resize()
    }
    window.addEventListener('resize', handleResize)
  }
})

onUnmounted(() => {
  chartInstance?.dispose()
})
</script>