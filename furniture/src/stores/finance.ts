import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { financeApi } from '@/services/api'

export const useFinanceStore = defineStore('finance', () => {
  const bills = ref<any[]>([])
  const summary = ref<any>({
    revenue: 0,
    cost: 0,
    grossMargin: 0,
    cashBalance: 0,
    receivableTotal: 0,
    payableTotal: 0,
    netCashflow: 0,
  })
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 获取账单列表
  const fetchBills = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await financeApi.getBills()
      bills.value = data
    } catch (err: any) {
      error.value = err.message || '获取账单列表失败'
      console.error('Failed to fetch bills:', err)
    } finally {
      loading.value = false
    }
  }

  // 获取财务汇总
  const fetchSummary = async () => {
    try {
      const data = await financeApi.getSummary()
      summary.value = data
    } catch (err: any) {
      console.error('Failed to fetch finance summary:', err)
    }
  }

  // 初始化时获取数据
  const init = async () => {
    await Promise.all([fetchBills(), fetchSummary()])
  }
  init()

  const receivableTotal = computed(() => summary.value.receivableTotal || 0)

  const payableTotal = computed(() => summary.value.payableTotal || 0)

  const netCashflow = computed(() => summary.value.netCashflow || 0)

  // 创建账单
  const createBill = async (billData: any) => {
    try {
      await financeApi.createBill(billData)
      await Promise.all([fetchBills(), fetchSummary()])
    } catch (err: any) {
      error.value = err.message || '创建账单失败'
      throw err
    }
  }

  // 更新账单
  const updateBill = async (id: string, billData: any) => {
    try {
      await financeApi.updateBill(id, billData)
      await Promise.all([fetchBills(), fetchSummary()])
    } catch (err: any) {
      error.value = err.message || '更新账单失败'
      throw err
    }
  }

  return {
    bills,
    summary,
    receivableTotal,
    payableTotal,
    netCashflow,
    loading,
    error,
    fetchBills,
    fetchSummary,
    createBill,
    updateBill,
  }
})
