<template>
  <div class="container mx-auto">
    <div class="grid grid-cols-12 gap-4">
      <div class="col-span-3">
        <FilterPanel />
      </div>
      <div class="col-span-9">
        <DashboardGrid />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import FilterPanel from '../components/FilterPanel.vue'
import DashboardGrid from '../components/DashboardGrid.vue'
</script>