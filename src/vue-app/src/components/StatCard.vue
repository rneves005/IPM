<template>
  <div class="bg-navy-900/70 rounded-lg shadow-lg border border-navy-800 overflow-hidden hover:border-navy-700 transition-all duration-300 hover:shadow-xl group">
    <div :class="['h-1.5', borderColorClass]"></div>
    <div class="p-5 flex items-center justify-between">
      <div class="flex-1">
        <div class="text-xs text-slate-400 uppercase tracking-wide font-semibold">{{ title }}</div>
        <div class="text-3xl font-bold mt-2 text-white drop-shadow-sm">{{ value }}</div>
        <div v-if="trend" class="text-xs mt-2.5 flex items-center space-x-1">
          <Icon :name="trend.positive ? 'trending-up' : 'trending-down'" :class="['w-3.5 h-3.5', trend.positive ? 'text-green-400' : 'text-red-400']" />
          <span :class="['font-semibold', trend.positive ? 'text-green-400' : 'text-red-400']">
            {{ trend.value > 0 ? '+' : '' }}{{ trend.value }}%
          </span>
          <span class="text-slate-400">vs. mês anterior</span>
        </div>
        <div v-else class="text-xs mt-2 text-slate-400"><slot name="meta"></slot></div>
      </div>
      <div :class="['ml-4 w-14 h-14 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110', iconBgClass]">
        <Icon v-if="icon" :name="icon" :class="['w-7 h-7', iconColorClass]" />
        <slot v-else name="icon">
          <Icon name="placeholder" :class="['w-6 h-6', iconColorClass]" />
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Icon from './Icon.vue'

interface Trend {
  value: number
  positive: boolean
}

const props = defineProps<{
  title: string
  value: string | number
  icon?: string
  trend?: Trend
  variant?: 'blue' | 'red' | 'orange' | 'purple' | 'green'
}>()

const borderColorClass = computed(() => {
  switch (props.variant) {
    case 'red': return 'bg-red-500'
    case 'orange': return 'bg-orange-500'
    case 'purple': return 'bg-purple-500'
    case 'green': return 'bg-green-500'
    case 'blue':
    default: return 'bg-blue-500'
  }
})

const iconBgClass = computed(() => {
  switch (props.variant) {
    case 'red': return 'bg-red-500/10'
    case 'orange': return 'bg-orange-500/10'
    case 'purple': return 'bg-purple-500/10'
    case 'green': return 'bg-green-500/10'
    case 'blue':
    default: return 'bg-blue-500/10'
  }
})

const iconColorClass = computed(() => {
  switch (props.variant) {
    case 'red': return 'text-red-400'
    case 'orange': return 'text-orange-400'
    case 'purple': return 'text-purple-400'
    case 'green': return 'text-green-400'
    case 'blue':
    default: return 'text-blue-400'
  }
})
</script>
