import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { inventoryApi } from '@/services/api'

export const useInventoryStore = defineStore('inventory', () => {
  const warehouses = ref<any[]>([])
  const routes = ref<any[]>([])
  const activeRouteId = ref('')
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 获取仓库列表
  const fetchWarehouses = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await inventoryApi.getWarehouses()
      warehouses.value = data
    } catch (err: any) {
      error.value = err.message || '获取仓库列表失败'
      console.error('Failed to fetch warehouses:', err)
    } finally {
      loading.value = false
    }
  }

  // 获取物流路线
  const fetchRoutes = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await inventoryApi.getRoutes()
      routes.value = data
      if (data.length > 0 && !activeRouteId.value) {
        activeRouteId.value = data[0].id
      }
    } catch (err: any) {
      error.value = err.message || '获取物流路线失败'
      console.error('Failed to fetch routes:', err)
    } finally {
      loading.value = false
    }
  }

  // 初始化时获取数据
  const init = async () => {
    await Promise.all([fetchWarehouses(), fetchRoutes()])
  }
  init()

  const activeRoute = computed(() => routes.value.find((item) => item.id === activeRouteId.value))

  const lowSafetyWarehouses = computed(() =>
    warehouses.value.filter((item) => item.safetyRate < 0.8),
  )

  const averageTurnover = computed(() => {
    if (!warehouses.value.length) return 0
    const total = warehouses.value.reduce((sum: number, item: any) => sum + item.turnoverDays, 0)
    return Number((total / warehouses.value.length).toFixed(1))
  })

  const selectRoute = (id: string) => {
    activeRouteId.value = id
  }

  // 更新路线
  const updateRoute = async (id: string, routeData: any) => {
    try {
      await inventoryApi.updateRoute(id, routeData)
      await fetchRoutes()
    } catch (err: any) {
      error.value = err.message || '更新路线失败'
      throw err
    }
  }

  return {
    warehouses,
    routes,
    activeRouteId,
    activeRoute,
    lowSafetyWarehouses,
    averageTurnover,
    loading,
    error,
    selectRoute,
    fetchWarehouses,
    fetchRoutes,
    updateRoute,
  }
})
