<template>
  <aside class="bg-navy-900/50 p-5 rounded-lg shadow-lg border border-navy-800">
    <h2 class="font-bold mb-4 text-white text-lg">Dashboard Personalizado</h2>
    <div class="space-y-4">
      <label class="block">
        <span class="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 block">Filtros</span>
      </label>
      <label class="block">
        <span class="text-sm text-slate-300 mb-1.5 block flex items-center gap-2">
          <span class="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
          Cidade
        </span>
        <select v-model="localCity" class="mt-1 block w-full rounded-lg border border-navy-700 bg-navy-800 text-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all" aria-label="Cidade">
          <option value="All">Todas</option>
          <option value="Porto">Porto</option>
          <option value="Lisboa">Lisboa</option>
          <option value="Barcelona">Barcelona</option>
        </select>
      </label>
      <label class="block">
        <span class="text-sm text-slate-300 mb-1.5 block">Tipo de Alojamento</span>
        <select v-model="localRoomType" class="mt-1 block w-full rounded-lg border border-navy-700 bg-navy-800 text-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all" aria-label="Tipo de propriedade">
          <option value="All">Todos os tipos</option>
          <option value="Entire home/apt">Casa/Apartamento</option>
          <option value="Private room">Quarto privado</option>
          <option value="Shared room">Quarto partilhado</option>
        </select>
      </label>
      <label class="block">
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm text-slate-300">Faixa de Preço</span>
          <span class="text-xs text-blue-400 font-semibold">€{{ priceRange[0] }} - €{{ priceRange[1] }}</span>
        </div>
        <DualRange v-model="priceRange" :min="0" :max="500" />
      </label>
      <label class="block">
        <span class="text-sm text-slate-300 mb-1.5 block">Período</span>
        <select v-model.number="localMonthsRange" class="mt-1 block w-full rounded-lg border border-navy-700 bg-navy-800 text-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all" aria-label="Período">
          <option :value="12">Últimos 12 meses</option>
          <option :value="6">Últimos 6 meses</option>
          <option :value="3">Últimos 3 meses</option>
        </select>
      </label>
      <div class="flex flex-col gap-2 pt-2">
        <button @click="applyFilters" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 hover:scale-105 active:scale-95">Aplicar Filtros</button>
        <button @click="clearFilters" class="px-4 py-2.5 border border-navy-700 text-slate-300 hover:bg-navy-800 rounded-lg font-medium transition-all hover:border-navy-600">Limpar</button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useDataStore } from '../stores/useDataStore'
import { ref } from 'vue'
import DualRange from './DualRange.vue'

const store = useDataStore()

// Filtros locais temporários
const localCity = ref(store.filters.city)
const localRoomType = ref(store.filters.roomType)
const localMonthsRange = ref(store.filters.monthsRange)
const priceRange = ref<[number, number]>([store.filters.priceMin ?? 0, store.filters.priceMax ?? 500])

function applyFilters() {
  store.filters.city = localCity.value
  store.filters.roomType = localRoomType.value
  store.filters.monthsRange = localMonthsRange.value
  store.filters.priceMin = priceRange.value[0]
  store.filters.priceMax = priceRange.value[1]
  store.applyFilters()
}

function clearFilters() {
  localCity.value = 'All'
  localRoomType.value = 'All'
  localMonthsRange.value = 12
  priceRange.value = [0, 500]
  store.clearFilters()
}
</script>
