import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { procurementApi } from '@/services/api'

type PurchaseStatus = 'all' | 'pending' | 'processing' | 'completed'

export const useProcurementStore = defineStore('procurement', () => {
  const status = ref<PurchaseStatus>('all')
  const orders = ref<any[]>([])
  const summary = ref({ pendingAmount: 0 })
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 获取采购单列表
  const fetchOrders = async () => {
    loading.value = true
    error.value = null
    try {
      const params = status.value === 'all' ? {} : { status: status.value }
      const data = await procurementApi.getOrders(params)
      orders.value = data
    } catch (err: any) {
      error.value = err.message || '获取采购单列表失败'
      console.error('Failed to fetch purchase orders:', err)
    } finally {
      loading.value = false
    }
  }

  // 获取汇总信息
  const fetchSummary = async () => {
    try {
      const data = await procurementApi.getSummary()
      summary.value = data
    } catch (err: any) {
      console.error('Failed to fetch procurement summary:', err)
    }
  }

  // 初始化时获取数据
  const init = async () => {
    await Promise.all([fetchOrders(), fetchSummary()])
  }
  init()

  const filtered = computed(() => orders.value)

  const pendingAmount = computed(() => summary.value.pendingAmount)

  const setStatus = (value: PurchaseStatus) => {
    status.value = value
    fetchOrders()
  }

  // 创建采购单
  const createOrder = async (orderData: any) => {
    try {
      await procurementApi.createOrder(orderData)
      await Promise.all([fetchOrders(), fetchSummary()])
    } catch (err: any) {
      error.value = err.message || '创建采购单失败'
      throw err
    }
  }

  // 更新采购单
  const updateOrder = async (id: string, orderData: any) => {
    try {
      await procurementApi.updateOrder(id, orderData)
      await Promise.all([fetchOrders(), fetchSummary()])
    } catch (err: any) {
      error.value = err.message || '更新采购单失败'
      throw err
    }
  }

  return {
    status,
    orders,
    filtered,
    pendingAmount,
    summary,
    loading,
    error,
    setStatus,
    fetchOrders,
    fetchSummary,
    createOrder,
    updateOrder,
  }
})
