import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { authApi } from '@/services/api'

interface User {
  id: string
  username: string
  name: string
  roleId?: string
  roleName?: string
  department?: string
  permissions?: string[]
}

export const useAuthStore = defineStore('auth', () => {
  // 初始化时从 localStorage 恢复状态
  const initToken = localStorage.getItem('token')
  const initUserStr = localStorage.getItem('user')
  const initUser = initUserStr ? JSON.parse(initUserStr) : null

  const token = ref<string | null>(initToken)
  const user = ref<User | null>(initUser)
  const isAuthenticated = ref<boolean>(!!initToken && !!initUser)

  // 登录
  const login = async (username: string, password: string) => {
    try {
      // 所有账户都通过 API 接口登录
      const response = await authApi.login({ username, password }) as any
      
      if (response?.token) {
        token.value = response.token
        user.value = response.user
        isAuthenticated.value = true
        
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        
        return { success: true }
      }
      
      return { success: false, message: response?.message || '登录失败' }
    } catch (error: any) {
      return { success: false, message: error?.response?.data?.message || error?.message || '登录失败，请检查账号密码' }
    }
  }

  // 退出登录
  const logout = async () => {
    // 先清除状态
    token.value = null
    user.value = null
    isAuthenticated.value = false
    
    // 清除本地存储
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    
    // 尝试调用后端退出接口（可选）
    try {
      await authApi.logout()
    } catch (error) {
      // 忽略退出接口的错误，确保即使接口失败也能正常退出
      console.warn('Logout API call failed:', error)
    }
    
    // 使用动态导入避免循环依赖
    import('@/router').then(({ default: router }) => {
      router.push('/login')
    })
  }

  // 检查是否已登录（从 localStorage 恢复状态）
  const checkAuth = () => {
    const storedToken = localStorage.getItem('token')
    const storedUserStr = localStorage.getItem('user')
    
    if (storedToken && storedUserStr) {
      try {
        const storedUser = JSON.parse(storedUserStr)
        token.value = storedToken
        user.value = storedUser
        isAuthenticated.value = true
        return true
      } catch (error) {
        // 如果解析失败，清除无效数据
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        token.value = null
        user.value = null
        isAuthenticated.value = false
        return false
      }
    }
    
    // 如果没有存储的数据，确保状态为未登录
    if (!storedToken || !storedUserStr) {
      token.value = null
      user.value = null
      isAuthenticated.value = false
    }
    
    return false
  }

  // 检查是否有权限
  const hasPermission = (permission: string): boolean => {
    if (!user.value) return false
    // admin 用户拥有所有权限
    if (user.value.username === 'admin' || user.value.roleId === 'role-admin') {
      return true
    }
    // 检查用户权限列表
    const userPermissions = user.value.permissions || []
    return userPermissions.includes(permission)
  }

  // 检查是否有任意一个权限
  const hasAnyPermission = (permissions: string[]): boolean => {
    return permissions.some(permission => hasPermission(permission))
  }

  // 是否是管理员
  const isAdmin = computed(() => {
    return user.value?.username === 'admin' || user.value?.roleId === 'role-admin'
  })

  return {
    token,
    user,
    isAuthenticated,
    isAdmin,
    login,
    logout,
    checkAuth,
    hasPermission,
    hasAnyPermission,
  }
})

