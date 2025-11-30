import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { dashboardApi } from '@/services/api'

export const useDashboardStore = defineStore('dashboard', () => {
  const metrics = ref<any[]>([])
  const todoList = ref<any[]>([])
  const recentOrders = ref<any[]>([])
  const warehouseAlerts = ref<any[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 获取所有仪表盘数据
  const fetchDashboardData = async () => {
    loading.value = true
    error.value = null
    try {
      const [metricsData, todosData, ordersData, alertsData] = await Promise.all([
        dashboardApi.getMetrics(),
        dashboardApi.getTodos(),
        dashboardApi.getRecentOrders(3),
        dashboardApi.getWarehouseAlerts(),
      ])

      metrics.value = metricsData
      todoList.value = todosData
      recentOrders.value = ordersData
      warehouseAlerts.value = alertsData
    } catch (err: any) {
      error.value = err.message || '获取仪表盘数据失败'
      console.error('Failed to fetch dashboard data:', err)
    } finally {
      loading.value = false
    }
  }

  // 初始化时获取数据
  fetchDashboardData()

  return {
    metrics,
    todoList,
    recentOrders,
    warehouseAlerts,
    loading,
    error,
    fetchDashboardData,
  }
})
