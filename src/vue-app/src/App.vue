<template>
  <div class="min-h-screen bg-navy-950 text-slate-100">
    <Header />
    <main class="p-6">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import Header from './components/Header.vue'
</script>
