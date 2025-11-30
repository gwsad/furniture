<template>
  <div class="layout">
    <app-sidebar :menu-items="menuItems" :active-path="activePath" />
    <div class="layout__content">
      <app-header />
      <main class="layout__main">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import AppHeader from './components/AppHeader.vue'
import AppSidebar from './components/AppSidebar.vue'

type MenuItem = {
  path: string
  label: string
  icon?: string
}

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

// 确保刷新时恢复认证状态
if (!authStore.isAuthenticated) {
  authStore.checkAuth()
}

const menuItems = computed<MenuItem[]>(() => {
  // 如果未登录，返回空菜单
  if (!authStore.isAuthenticated || !authStore.user) {
    return []
  }
  
  const matchedRoot = route.matched.find((record) => record.path === '/')
  const fallbackRoot = router
    .getRoutes()
    .find((record) => record.path === '/' && record.children && record.children.length > 0)

  const children = matchedRoot?.children ?? fallbackRoot?.children ?? []

  return children
    .filter((child) => {
      // 必须有 label 才显示
      if (!child.meta?.label) return false
      
      // admin 用户可以看到所有菜单
      if (authStore.isAdmin) return true
      
      // 如果用户已登录但还没有权限数据，暂时显示所有菜单（等待后端返回权限数据）
      if (!authStore.user?.permissions || authStore.user.permissions.length === 0) {
        return true
      }
      
      // 检查路由权限
      const routePermission = child.meta?.permission as string[] | undefined
      if (routePermission && routePermission.length > 0) {
        return authStore.hasAnyPermission(routePermission)
      }
      
      return true
    })
    .map((child) => ({
      path: child.path.startsWith('/') ? child.path : `/${child.path}`,
      label: child.meta?.label as string,
      icon: child.meta?.icon as string | undefined,
    }))
})

const activePath = computed(() => route.path)
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 260px 1fr;
  background-color: #f5f7fa;
}

.layout__content {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.layout__main {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background-color: #f5f7fa;
}

@media (max-width: 1024px) {
  .layout {
    grid-template-columns: 220px 1fr;
  }
}
</style>
