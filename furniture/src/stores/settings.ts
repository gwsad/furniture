import { ref } from 'vue'
import { defineStore } from 'pinia'
import { settingsApi } from '@/services/api'

export const useSettingsStore = defineStore('settings', () => {
  const roles = ref<any[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 获取角色列表
  const fetchRoles = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await settingsApi.getRoles()
      roles.value = data
    } catch (err: any) {
      error.value = err.message || '获取角色列表失败'
      console.error('Failed to fetch roles:', err)
    } finally {
      loading.value = false
    }
  }

  // 初始化时获取数据
  fetchRoles()

  // 创建角色
  const createRole = async (roleData: any) => {
    try {
      const data = await settingsApi.createRole(roleData)
      await fetchRoles()
      return data
    } catch (err: any) {
      error.value = err.message || '创建角色失败'
      throw err
    }
  }

  // 更新角色
  const updateRole = async (id: string, roleData: any) => {
    try {
      const data = await settingsApi.updateRole(id, roleData)
      await fetchRoles()
      return data
    } catch (err: any) {
      error.value = err.message || '更新角色失败'
      throw err
    }
  }

  // 删除角色
  const deleteRole = async (id: string) => {
    try {
      await settingsApi.deleteRole(id)
      await fetchRoles()
    } catch (err: any) {
      error.value = err.message || '删除角色失败'
      throw err
    }
  }

  return {
    roles,
    loading,
    error,
    fetchRoles,
    createRole,
    updateRole,
    deleteRole,
  }
})
