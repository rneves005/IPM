<template>
  <div class="bg-navy-900 rounded-lg shadow-xl p-6 border border-navy-800 max-w-2xl animate-fadeIn">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h3 class="text-lg font-bold text-white flex items-center gap-2">
          <span class="w-1 h-6 bg-blue-500 rounded-full"></span>
          Selecionar Widgets
        </h3>
        <p class="text-sm text-slate-400 mt-1">Escolha os widgets para exibir no dashboard</p>
      </div>
      <button @click="$emit('close')" aria-label="Fechar" class="p-2 hover:bg-navy-800 rounded-lg transition-all hover:scale-110"><Icon name="close" class="w-5 h-5 text-slate-400 hover:text-white" /></button>
    </div>

    <div class="space-y-6">
      <div v-for="(group, idx) in categories" :key="idx">
        <h4 class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">{{ group.label }}</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            v-for="w in group.widgets"
            :key="w.id"
            @click="toggle(w.id)"
            :class="[
              'p-4 rounded-lg border text-left transition-all duration-200',
              isActive(w.id)
                ? 'border-blue-500 bg-blue-600/20 shadow-lg shadow-blue-500/20'
                : 'border-navy-700 bg-navy-800/50 hover:bg-navy-800 hover:border-navy-600'
            ]"
          >
            <div class="flex items-start space-x-3">
              <div class="flex-shrink-0 pt-0.5">
                <Icon name="chart" :class="['w-5 h-5', isActive(w.id) ? 'text-blue-400' : 'text-slate-500']" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between mb-1">
                  <h5 :class="['font-semibold text-sm', isActive(w.id) ? 'text-white' : 'text-slate-200']">{{ w.name }}</h5>
                  <span v-if="isActive(w.id)" class="text-xs text-blue-100 bg-blue-600 px-2 py-0.5 rounded font-medium ml-2 flex-shrink-0">Ativo</span>
                </div>
                <p class="text-xs text-slate-400 leading-relaxed">{{ w.description }}</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Icon from './Icon.vue'
import { useDataStore } from '../stores/useDataStore'

const store = useDataStore()

const categories = [
  {
    label: 'Visão Geral',
    widgets: [
      { id: 'overview_stats', name: 'Estatísticas Gerais', description: 'Visão geral dos indicadores principais' },
      { id: 'key_insights', name: 'Insights Principais', description: 'Análise automática dos dados mais relevantes' }
    ]
  },
  {
    label: 'Análise Detalhada',
    widgets: [
      { id: 'time_series', name: 'Evolução Temporal', description: 'Gráfico de evolução ao longo do tempo' },
      { id: 'neighbourhood_impact', name: 'Impacto por Bairro', description: 'Análise detalhada por localização' },
      { id: 'room_distribution', name: 'Distribuição por Tipo', description: 'Tipos de alojamento disponíveis' },
      { id: 'price_analysis', name: 'Análise de Preços', description: 'Evolução e comparação de preços' },
      { id: 'availability_patterns', name: 'Padrões de Disponibilidade', description: 'Análise de ocupação e sazonalidade' },
      { id: 'city_comparison', name: 'Comparação entre Cidades', description: 'Benchmark com outras cidades' }
    ]
  },
  {
    label: 'Impacto Social',
    widgets: [
      { id: 'social_impact', name: 'Impacto Social', description: 'Efeitos na habitação residencial' }
    ]
  },
  {
    label: 'Regulamentação',
    widgets: [
      { id: 'regulatory_alerts', name: 'Alertas Regulamentares', description: 'Propriedades que requerem atenção' }
    ]
  }
]

function toggle(id: string) {
  store.toggleWidget(id)
}

function isActive(id: string) {
  return store.activeWidgets.includes(id)
}
</script>