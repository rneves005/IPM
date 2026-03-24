<template>
  <div class="bg-navy-900/50 rounded-lg p-6 border border-navy-800">
    <div class="flex items-start justify-between mb-6">
      <div>
        <h3 class="text-lg font-semibold text-white">Impacto Social Estimado</h3>
        <p class="text-sm text-slate-400 mt-1">
          Análise cruzada com dados de mercado residencial e censos
        </p>
      </div>
      <div class="px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
        <span class="text-xs text-yellow-400 font-semibold">Estimativas</span>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div
        v-for="(impact, index) in impacts"
        :key="index"
        class="bg-navy-800/50 p-5 rounded-lg border border-navy-700 hover:border-navy-600 transition-all"
      >
        <div class="flex items-start space-x-3">
          <div :class="['p-2 rounded-lg', getIconBgClass(impact.color)]">
            <Icon :name="impact.icon" :class="['w-5 h-5', getIconColor(impact.color)]" />
          </div>
          <div class="flex-1">
            <p :class="['text-3xl font-bold', getTextColor(impact.color)]">{{ impact.value }}</p>
            <p class="text-sm font-semibold text-white mt-1">{{ impact.metric }}</p>
            <p class="text-xs text-slate-400 mt-2 leading-relaxed">{{ impact.description }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
      <div class="flex items-start space-x-2">
        <Icon name="alert-circle" class="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
        <div class="text-xs text-slate-300 leading-relaxed">
          <p class="font-semibold text-blue-400 mb-1">Metodologia</p>
          <p>
            Estimativas baseadas em: correlação entre densidade de AL e preços de renda (INE),
            estudos académicos sobre deslocamento residencial, e análise de padrões de disponibilidade
            que indicam uso comercial vs. partilha ocasional.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Icon from '../Icon.vue'

interface Props {
  filters?: any
}

defineProps<Props>()

const impacts = [
  {
    metric: 'Habitações Convertidas',
    value: '342',
    description: 'Unidades de longa duração convertidas em AL',
    icon: 'home',
    color: 'red'
  },
  {
    metric: 'Aumento Médio de Renda',
    value: '+43%',
    description: 'Bairros históricos nos últimos 5 anos',
    icon: 'trending-up',
    color: 'orange'
  },
  {
    metric: 'Famílias Afetadas',
    value: '~1,200',
    description: 'Estimativa baseada em dados de mercado residencial',
    icon: 'users',
    color: 'purple'
  }
]

function getIconBgClass(color: string): string {
  const classes = {
    red: 'bg-red-500/10',
    orange: 'bg-orange-500/10',
    purple: 'bg-purple-500/10'
  }
  return classes[color as keyof typeof classes]
}

function getIconColor(color: string): string {
  const classes = {
    red: 'text-red-400',
    orange: 'text-orange-400',
    purple: 'text-purple-400'
  }
  return classes[color as keyof typeof classes]
}

function getTextColor(color: string): string {
  const classes = {
    red: 'text-red-400',
    orange: 'text-orange-400',
    purple: 'text-purple-400'
  }
  return classes[color as keyof typeof classes]
}
</script>