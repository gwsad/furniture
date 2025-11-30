import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { ordersApi } from '@/services/api'

type OrderStatus = 'all' | 'pending' | 'processing' | 'completed'

export const useOrdersStore = defineStore('orders', () => {
  const keyword = ref('')
  const status = ref<OrderStatus>('all')
  const orders = ref<any[]>([])
  const summary = ref({
    totalAmount: 0,
    pendingCount: 0,
    processingCount: 0,
    completedCount: 0,
  })
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 获取订单列表
  const fetchOrders = async () => {
    loading.value = true
    error.value = null
    try {
      const params: { keyword?: string; status?: string } = {}
      if (keyword.value) params.keyword = keyword.value
      if (status.value !== 'all') params.status = status.value

      const [ordersData, summaryData] = await Promise.all([
        ordersApi.getOrders(params),
        ordersApi.getSummary(params),
      ])

      orders.value = ordersData
      summary.value = summaryData
    } catch (err: any) {
      error.value = err.message || '获取订单列表失败'
      console.error('Failed to fetch orders:', err)
    } finally {
      loading.value = false
    }
  }

  // 初始化时获取数据
  fetchOrders()

  const filteredOrders = computed(() => orders.value)

  const setStatus = (value: OrderStatus) => {
    status.value = value
    fetchOrders()
  }

  const setKeyword = (value: string) => {
    keyword.value = value
    fetchOrders()
  }

  // 创建订单
  const createOrder = async (orderData: any) => {
    try {
      await ordersApi.createOrder(orderData)
      await fetchOrders()
    } catch (err: any) {
      error.value = err.message || '创建订单失败'
      throw err
    }
  }

  // 更新订单
  const updateOrder = async (id: string, orderData: any) => {
    try {
      await ordersApi.updateOrder(id, orderData)
      await fetchOrders()
    } catch (err: any) {
      error.value = err.message || '更新订单失败'
      throw err
    }
  }

  // 删除订单
  const deleteOrder = async (id: string) => {
    try {
      await ordersApi.deleteOrder(id)
      await fetchOrders()
    } catch (err: any) {
      error.value = err.message || '删除订单失败'
      throw err
    }
  }

  return {
    keyword,
    status,
    orders,
    filteredOrders,
    summary,
    loading,
    error,
    setStatus,
    setKeyword,
    fetchOrders,
    createOrder,
    updateOrder,
    deleteOrder,
  }
})
