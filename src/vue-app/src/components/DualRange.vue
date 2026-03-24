<template>
  <div class="dual-range">
    <div class="w-full flex items-center gap-3">
      <input type="range" :min="min" :max="max" v-model.number="localMin" @input="onInput" class="w-full" />
      <input type="range" :min="min" :max="max" v-model.number="localMax" @input="onInput" class="w-full" />
    </div>
    <div class="flex justify-between text-sm text-slate-400 mt-2">
      <div>€{{ localMin }}</div>
      <div>€{{ localMax }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, defineProps, defineEmits } from 'vue'

const props = defineProps<{ min?: number; max?: number; modelValue: [number, number] }>()
const emit = defineEmits(['update:modelValue'])

const min = props.min ?? 0
const max = props.max ?? 500

const localMin = ref(props.modelValue?.[0] ?? min)
const localMax = ref(props.modelValue?.[1] ?? max)

function emitUpdate() {
  // ensure min <= max
  if (localMin.value > localMax.value) {
    const tmp = localMin.value
    localMin.value = localMax.value
    localMax.value = tmp
  }
  // emit v-model update
  emit('update:modelValue', [localMin.value, localMax.value])
}

function onInput() {
  emitUpdate()
}

watch(() => props.modelValue, (val) => {
  if (!val) return
  localMin.value = val[0]
  localMax.value = val[1]
})
</script>

<style scoped>
.dual-range input[type="range"] { height: 8px }
</style>