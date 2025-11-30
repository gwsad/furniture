import { ref } from 'vue'
import { defineStore } from 'pinia'
import { reportsApi } from '@/services/api'

export const useReportsStore = defineStore('reports', () => {
  const reports = ref<any[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 获取报表预设
  const fetchPresets = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await reportsApi.getPresets()
      reports.value = data
    } catch (err: any) {
      error.value = err.message || '获取报表预设失败'
      console.error('Failed to fetch report presets:', err)
    } finally {
      loading.value = false
    }
  }

  // 初始化时获取数据
  fetchPresets()

  // 生成报表
  const generateReport = async (presetId: string) => {
    try {
      const data = await reportsApi.generateReport({ presetId })
      return data
    } catch (err: any) {
      error.value = err.message || '生成报表失败'
      throw err
    }
  }

  return {
    reports,
    loading,
    error,
    fetchPresets,
    generateReport,
  }
})
