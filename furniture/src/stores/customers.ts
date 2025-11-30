import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { customersApi } from '@/services/api'

type TicketStatus = 'pending' | 'processing' | 'completed'

export const useCustomersStore = defineStore('customers', () => {
  const tickets = ref<any[]>([])
  const statusDistribution = ref<Record<TicketStatus, number>>({
    pending: 0,
    processing: 0,
    completed: 0,
  })
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 获取工单列表
  const fetchTickets = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await customersApi.getTickets()
      tickets.value = data
    } catch (err: any) {
      error.value = err.message || '获取工单列表失败'
      console.error('Failed to fetch tickets:', err)
    } finally {
      loading.value = false
    }
  }

  // 获取状态分布
  const fetchStatusDistribution = async () => {
    try {
      const data = await customersApi.getStatusDistribution()
      statusDistribution.value = data
    } catch (err: any) {
      console.error('Failed to fetch status distribution:', err)
    }
  }

  // 初始化时获取数据
  const init = async () => {
    await Promise.all([fetchTickets(), fetchStatusDistribution()])
  }
  init()

  // 创建工单
  const createTicket = async (ticketData: any) => {
    try {
      await customersApi.createTicket(ticketData)
      await Promise.all([fetchTickets(), fetchStatusDistribution()])
    } catch (err: any) {
      error.value = err.message || '创建工单失败'
      throw err
    }
  }

  // 更新工单
  const updateTicket = async (id: string, ticketData: any) => {
    try {
      await customersApi.updateTicket(id, ticketData)
      await Promise.all([fetchTickets(), fetchStatusDistribution()])
    } catch (err: any) {
      error.value = err.message || '更新工单失败'
      throw err
    }
  }

  return {
    tickets,
    statusDistribution,
    loading,
    error,
    fetchTickets,
    fetchStatusDistribution,
    createTicket,
    updateTicket,
  }
})
