<template>
  <header class="bg-navy-900 shadow-lg border-b border-navy-800 backdrop-blur-sm">
    <div class="container mx-auto px-6 py-4 flex items-center justify-between">
      <h1 class="text-xl font-bold text-white flex items-center gap-2">
        <span class="w-2 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></span>
        InsideAirbnb Analytics
      </h1>
      <nav class="flex gap-3 items-center">
        <button aria-label="Exportar para CSV" @click="store.exportFilteredCSV()" class="px-4 py-2 rounded-lg bg-navy-800 border border-navy-700 text-slate-200 hover:bg-navy-700 hover:border-navy-600 flex items-center gap-2 text-sm font-medium transition-all hover:scale-105 active:scale-95"><Icon name="download" class="w-4 h-4" />CSV</button>
        <button aria-label="Exportar para JSON" @click="store.exportFilteredJSON()" class="px-4 py-2 rounded-lg bg-navy-800 border border-navy-700 text-slate-200 hover:bg-navy-700 hover:border-navy-600 flex items-center gap-2 text-sm font-medium transition-all hover:scale-105 active:scale-95"><Icon name="download" class="w-4 h-4" />JSON</button>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useDataStore } from '../stores/useDataStore'
import Icon from './Icon.vue'
const store = useDataStore()
</script>

<style scoped>
button { transition: background-color .12s ease }
</style>
