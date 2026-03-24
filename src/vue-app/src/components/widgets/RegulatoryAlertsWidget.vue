<template>
  <div class="bg-navy-900/50 rounded-lg shadow-lg p-6 border border-navy-800" role="region" aria-label="Alertas Regulamentares">
    <div class="flex items-center justify-between mb-5">
      <div class="flex items-center space-x-2">
        <div class="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
        <h3 class="text-lg font-semibold text-white">Alertas Regulamentares</h3>
      </div>
      <!-- BOTÃO "Gerar Relatório" REMOVIDO -->
    </div>
    <div class="space-y-3">
      <div v-for="(alert, index) in alerts" :key="index" class="bg-navy-800/50 border-l-4 rounded-lg p-4 hover:bg-navy-800 transition-all duration-200 hover:shadow-lg group" :class="getBorderColor(alert.severity)">
        <div class="flex items-start justify-between gap-4">
          <div class="flex-1">
            <div class="flex items-center gap-3 mb-2">
              <span class="text-lg font-bold text-white">{{ alert.neighbourhood }}</span>
              <span class="text-3xl font-bold drop-shadow-sm" :class="getTextColor(alert.severity)">{{ alert.count }}</span>
            </div>
            <p class="text-sm text-slate-300 leading-relaxed">{{ alert.issue }}</p>
          </div>
          <!-- BOTÃO "Ver Detalhes" REMOVIDO -->
        </div>
      </div>
    </div>
    <div class="mt-5 p-4 bg-navy-800/30 border border-navy-700 rounded-lg">
      <p class="text-xs text-slate-400 leading-relaxed">
        <strong class="text-slate-300">Nota:</strong> Alertas baseados em critérios regulamentares e análise de padrões que indicam potencial não-conformidade com legislação local de alojamento turístico.
      </p>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
const alerts = ref([
  { neighbourhood: 'Alfama', count: 45, issue: 'Propriedades com +300 dias de ocupação/ano', severity: 'high' },
  { neighbourhood: 'Chiado', count: 12, issue: 'Aumento de preços >20% no último trimestre', severity: 'medium' },
  { neighbourhood: 'Bairro Alto', count: 89, issue: 'Alta concentração de AL em zona residencial', severity: 'high' },
  { neighbourhood: 'Baixa', count: 165, issue: 'Excede limites recomendados de densidade AL', severity: 'high' }
])
function getBorderColor(severity: string) {
  return severity === 'high' ? 'border-red-500' : 'border-orange-500'
}
function getTextColor(severity: string) {
  return severity === 'high' ? 'text-red-400' : 'text-orange-400'
}
// Função generateReport removida pois não é mais necessária
</script>