import { defineStore } from 'pinia'
import { computed, ref, reactive } from 'vue'
import { exportCSV, exportJSON } from '../utils/export'
import axios from 'axios'

// Interfaces TypeScript
interface Listing {
  id: string
  host_id: string
  host_name: string
  neighbourhood: string
  latitude: number
  longitude: number
  room_type: string
  price: number
  minimum_nights: number
  availability_365: number
  reviews_per_month: number | null
  calculated_host_listings_count: number
  last_review: string | null
  city: string
}

interface NeighbourhoodData {
  neighbourhood: string
  listings_count: number
  average_price: number
  high_availability_count: number
}

interface TimeSeriesData {
  date: string
  listings_count: number
  average_price: number
  occupancy_rate: number
}

// Mock data temporário (depois pode vir da API)
const mockListings = [
  {
    id: "1001",
    host_id: "501",
    host_name: "Ana Silva",
    neighbourhood: "Baixa",
    latitude: 41.1496,
    longitude: -8.6109,
    room_type: "Entire home/apt",
    price: 85,
    minimum_nights: 2,
    availability_365: 320,
    reviews_per_month: 2.3,
    calculated_host_listings_count: 3,
    last_review: "2024-09-15",
    city: "Porto"
  },
  {
    id: "1002",
    host_id: "502",
    host_name: "João Costa",
    neighbourhood: "Cedofeita",
    latitude: 41.1621,
    longitude: -8.6291,
    room_type: "Private room",
    price: 45,
    minimum_nights: 1,
    availability_365: 180,
    reviews_per_month: 1.8,
    calculated_host_listings_count: 1,
    last_review: "2024-10-01",
    city: "Porto"
  },
  {
    id: "1003",
    host_id: "503",
    host_name: "Maria Santos",
    neighbourhood: "Foz do Douro",
    latitude: 41.1506,
    longitude: -8.6756,
    room_type: "Entire home/apt",
    price: 120,
    minimum_nights: 3,
    availability_365: 340,
    reviews_per_month: 3.1,
    calculated_host_listings_count: 5,
    last_review: "2024-09-28",
    city: "Porto"
  }
]

const mockNeighbourhoodData = [
  {
    neighbourhood: "Baixa",
    listings_count: 245,
    average_price: 78,
    high_availability_count: 165
  },
  {
    neighbourhood: "Cedofeita",
    listings_count: 189,
    average_price: 65,
    high_availability_count: 87
  },
  {
    neighbourhood: "Foz do Douro",
    listings_count: 156,
    average_price: 105,
    high_availability_count: 98
  },
  {
    neighbourhood: "Campanhã",
    listings_count: 98,
    average_price: 55,
    high_availability_count: 45
  }
]

const mockTimeSeriesData = [
  { date: "2024-01", listings_count: 980, average_price: 72, occupancy_rate: 0.68 },
  { date: "2024-02", listings_count: 995, average_price: 75, occupancy_rate: 0.71 },
  { date: "2024-03", listings_count: 1020, average_price: 78, occupancy_rate: 0.74 },
  { date: "2024-04", listings_count: 1045, average_price: 82, occupancy_rate: 0.79 },
  { date: "2024-05", listings_count: 1078, average_price: 85, occupancy_rate: 0.82 },
  { date: "2024-06", listings_count: 1120, average_price: 88, occupancy_rate: 0.85 },
  { date: "2024-07", listings_count: 1180, average_price: 95, occupancy_rate: 0.88 },
  { date: "2024-08", listings_count: 1195, average_price: 98, occupancy_rate: 0.86 },
  { date: "2024-09", listings_count: 1160, average_price: 92, occupancy_rate: 0.81 },
  { date: "2024-10", listings_count: 1140, average_price: 88, occupancy_rate: 0.76 }
]

export const useDataStore = defineStore('data', () => {
  const originalListings = ref(mockListings)
  const listings = ref([...originalListings.value])
  const neighbourhoods = ref(mockNeighbourhoodData)
  const timeseries = ref(mockTimeSeriesData)

  const filters = reactive({
    city: 'All',
    roomType: 'All',
    priceMin: 0,
    priceMax: 500,
    monthsRange: 12
  })

  const filteredListings = computed(() => {
    return listings.value.filter(l => {
      if (filters.city !== 'All' && l.city !== filters.city) return false
      if (filters.roomType !== 'All' && l.room_type !== filters.roomType) return false
      if (l.price > filters.priceMax) return false
      if (l.price < filters.priceMin) return false
      return true
    })
  })

  const totalListings = computed(() => filteredListings.value.length)
  const averagePrice = computed(() => {
    if (!filteredListings.value.length) return 0
    const sum = filteredListings.value.reduce((s, l) => s + l.price, 0)
    return Math.round(sum / filteredListings.value.length)
  })

  // Recalcular neighbourhoods baseado nas listagens filtradas
  const filteredNeighbourhoods = computed(() => {
    const neighbourhoodMap = new Map<string, {
      listings_count: number,
      total_price: number,
      high_availability_count: number
    }>()

    filteredListings.value.forEach(listing => {
      const neighbourhood = listing.neighbourhood
      if (!neighbourhood) return

      if (!neighbourhoodMap.has(neighbourhood)) {
        neighbourhoodMap.set(neighbourhood, {
          listings_count: 0,
          total_price: 0,
          high_availability_count: 0
        })
      }

      const data = neighbourhoodMap.get(neighbourhood)!
      data.listings_count++
      data.total_price += listing.price
      if (listing.availability_365 > 300) {
        data.high_availability_count++
      }
    })

    const result = Array.from(neighbourhoodMap.entries()).map(([neighbourhood, data]) => ({
      neighbourhood,
      listings_count: data.listings_count,
      average_price: Math.round(data.total_price / data.listings_count),
      high_availability_count: data.high_availability_count
    }))

    // Ordenar por listings_count e pegar top 20
    return result.sort((a, b) => b.listings_count - a.listings_count).slice(0, 20)
  })

  // Filtrar timeseries por periodo
  const filteredTimeseries = computed(() => {
    const monthsToShow = filters.monthsRange
    return timeseries.value.slice(-monthsToShow)
  })

  const avgOccupancyRate = computed(() => {
    if (!filteredListings.value.length) return 0
    const sum = filteredListings.value.reduce((s, l) => s + l.availability_365, 0)
    return Math.round((sum / filteredListings.value.length / 365) * 100) / 100
  })

  // Simple delta computations comparing latest two points in time series
  const latestTS = computed(() => filteredTimeseries.value[filteredTimeseries.value.length - 1] ?? null)
  const prevTS = computed(() => filteredTimeseries.value[filteredTimeseries.value.length - 2] ?? null)

  const priceDeltaPercent = computed(() => {
    if (!latestTS.value || !prevTS.value) return 0
    if (!prevTS.value.average_price) return 0
    return Math.round(((latestTS.value.average_price - prevTS.value.average_price) / prevTS.value.average_price) * 100 * 10) / 10
  })

  const listingsDeltaPercent = computed(() => {
    if (!latestTS.value || !prevTS.value) return 0
    if (!prevTS.value.listings_count) return 0
    return Math.round(((latestTS.value.listings_count - prevTS.value.listings_count) / prevTS.value.listings_count) * 100 * 10) / 10
  })

  const occupancyDeltaPercent = computed(() => {
    if (!latestTS.value || !prevTS.value) return 0
    if (!prevTS.value.occupancy_rate) return 0
    return Math.round(((latestTS.value.occupancy_rate - prevTS.value.occupancy_rate) / prevTS.value.occupancy_rate) * 100 * 10) / 10
  })

  function applyFilters() {
    // placeholder for server-side filtering extension
  }

  function clearFilters() {
    filters.city = 'All'
    filters.roomType = 'All'
    filters.priceMin = 0
    filters.priceMax = 500
  }

  async function fetchFromMock(server = 'http://localhost:4000') {
    try {
      const [resListings, resNeighbourhoods, resTimeseries] = await Promise.all([
        axios.get(`${server}/listings`),
        axios.get(`${server}/neighbourhoods`),
        axios.get(`${server}/timeseries`)
      ])
      originalListings.value = resListings.data
      listings.value = [...originalListings.value]
      neighbourhoods.value = resNeighbourhoods.data
      timeseries.value = resTimeseries.data
    } catch (e) {
      console.warn('Failed to fetch mock API, using bundled data', e)
    }
  }

  function exportFilteredCSV(filename = 'listings.csv') {
    exportCSV(filteredListings.value, filename)
  }

  function exportFilteredJSON(filename = 'listings.json') {
    exportJSON(filteredListings.value, filename)
  }

  const activeWidgets = ref<string[]>(['overview_stats','time_series','city_comparison'])

  function toggleWidget(id: string) {
    const idx = activeWidgets.value.indexOf(id)
    if (idx >= 0) activeWidgets.value.splice(idx, 1)
    else activeWidgets.value.push(id)
  }

  return {
    originalListings,
    listings,
    neighbourhoods: filteredNeighbourhoods,
    timeseries: filteredTimeseries,
    filters,
    filteredListings,
    totalListings,
    averagePrice,
    avgOccupancyRate,
    priceDeltaPercent,
    listingsDeltaPercent,
    occupancyDeltaPercent,
    activeWidgets,
    toggleWidget,
    applyFilters,
    clearFilters,
    fetchFromMock,
    exportFilteredCSV,
    exportFilteredJSON
  }
})