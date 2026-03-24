<template>
  <component :is="iconComp" v-bind="attrs" :class="computedClass" />
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import {
  ChartBarIcon,
  MapPinIcon,
  BanknotesIcon,
  ExclamationTriangleIcon,
  ArrowDownTrayIcon,
  Squares2X2Icon,
  XMarkIcon,
  UsersIcon,
  HomeIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  LightBulbIcon,
  ArrowTrendingDownIcon,
  InformationCircleIcon
} from '@heroicons/vue/24/outline'

const props = defineProps<{ name: string; class?: string }>()
const attrs = useAttrs()

const icons: Record<string, any> = {
  listings: Squares2X2Icon,
  chart: ChartBarIcon,
  map: MapPinIcon,
  price: BanknotesIcon,
  alert: ExclamationTriangleIcon,
  download: ArrowDownTrayIcon,
  close: XMarkIcon,
  occupancy: UsersIcon,
  home: HomeIcon,
  'dollar-sign': CurrencyDollarIcon,
  'trending-up': ArrowTrendingUpIcon,
  'map-pin': MapPinIcon,
  users: UsersIcon,
  lightbulb: LightBulbIcon,
  'alert-triangle': ExclamationTriangleIcon,
  'trending-down': ArrowTrendingDownIcon,
  'alert-circle': InformationCircleIcon,
  placeholder: Squares2X2Icon
}

const iconComp = computed(() => icons[props.name] ?? icons.placeholder)
const computedClass = computed(() => (props.class ? props.class : 'w-5 h-5'))
</script>
