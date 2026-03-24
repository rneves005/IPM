<template>
  <div class="bg-slate-900 rounded shadow p-4 border border-slate-800" role="region" aria-label="Padrões de Disponibilidade">
    <h3 class="font-semibold mb-3">Padrões de Disponibilidade</h3>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div class="p-4 bg-slate-800 rounded border border-slate-700">
        <div class="flex items-center space-x-2 mb-2">
          <span class="text-sm font-medium text-slate-200">Alta Disponibilidade</span>
        </div>
        <p class="text-2xl font-bold text-slate-100">495</p>
        <p class="text-xs text-slate-400 mt-1">+300 dias/ano disponíveis</p>
      </div>

      <div class="p-4 bg-slate-800 rounded border border-slate-700">
        <div class="flex items-center space-x-2 mb-2">
          <span class="text-sm font-medium text-slate-200">Ocupação Média</span>
        </div>
        <p class="text-2xl font-bold text-slate-100">76%</p>
        <p class="text-xs text-slate-400 mt-1">Taxa anual estimada</p>
      </div>

      <div class="p-4 bg-slate-800 rounded border border-slate-700">
        <div class="flex items-center space-x-2 mb-2">
          <span class="text-sm font-medium text-slate-200">Sazonalidade</span>
        </div>
        <p class="text-2xl font-bold text-slate-100">Alta</p>
        <p class="text-xs text-slate-400 mt-1">Verão +45% vs. inverno</p>
      </div>
    </div>

    <div class="p-4 bg-slate-800 rounded border border-slate-700">
      <h4 class="text-sm font-medium mb-3 text-slate-200">Insights de Disponibilidade</h4>
      <ul class="space-y-2 text-sm text-slate-300">
        <li>43% das propriedades estão disponíveis mais de 300 dias/ano, indicando exploração comercial</li>
        <li>Pico de procura entre Junho-Setembro com taxas de ocupação superiores a 90%</li>
        <li>Bairros históricos têm menor sazonalidade, mantendo ocupação elevada todo o ano</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>