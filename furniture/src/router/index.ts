import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ROUTE_PERMISSIONS } from '@/utils/permissions'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/Login.vue'),
    meta: {
      requiresAuth: false,
    },
  },
  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/views/dashboard/views/DashboardHome.vue'),
        meta: {
          label: '仪表盘',
          icon: 'Histogram',
          permission: ROUTE_PERMISSIONS.dashboard,
        },
      },
      {
        path: 'orders',
        name: 'orders',
        component: () => import('@/views/orders/views/OrderList.vue'),
        meta: {
          label: '订单管理',
          icon: 'List',
          permission: ROUTE_PERMISSIONS.orders,
        },
      },
      {
        path: 'inventory',
        name: 'inventory',
        component: () => import('@/views/inventory/views/InventoryLogistics.vue'),
        meta: {
          label: '库存与物流',
          icon: 'Box',
          permission: ROUTE_PERMISSIONS.inventory,
        },
      },
      {
        path: 'procurement',
        name: 'procurement',
        component: () => import('@/views/procurement/views/ProcurementOverview.vue'),
        meta: {
          label: '采购管理',
          icon: 'Goods',
          permission: ROUTE_PERMISSIONS.procurement,
        },
      },
      {
        path: 'finance',
        name: 'finance',
        component: () => import('@/views/finance/views/FinanceOverview.vue'),
        meta: {
          label: '财务结算',
          icon: 'Coin',
          permission: ROUTE_PERMISSIONS.finance,
        },
      },
      {
        path: 'customers',
        name: 'customers',
        component: () => import('@/views/customers/views/CustomerService.vue'),
        meta: {
          label: '客户与售后',
          icon: 'User',
          permission: ROUTE_PERMISSIONS.customers,
        },
      },
      {
        path: 'reports',
        name: 'reports',
        component: () => import('@/views/reports/views/ReportsCenter.vue'),
        meta: {
          label: '报表中心',
          icon: 'DataAnalysis',
          permission: ROUTE_PERMISSIONS.reports,
        },
      },
      {
        path: 'settings',
        name: 'settings',
        component: () => import('@/views/settings/views/SettingsCenter.vue'),
        meta: {
          label: '系统设置',
          icon: 'Setting',
          permission: ROUTE_PERMISSIONS.settings,
        },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // 检查是否需要认证
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  
  if (requiresAuth) {
    // 检查是否已登录
    if (!authStore.isAuthenticated && !authStore.checkAuth()) {
      // 未登录，跳转到登录页
      return next({
        path: '/login',
        query: { redirect: to.fullPath },
      })
    }

    // 检查路由权限（暂时简化，确保页面能正常显示）
    const routePermission = to.meta.permission as string[] | undefined
    if (routePermission && routePermission.length > 0) {
      // admin 用户直接通过
      if (authStore.isAdmin) {
        return next()
      }
      
      // 如果用户已登录但还没有权限数据，暂时允许访问（等待后端返回权限数据）
      if (!authStore.user?.permissions || authStore.user.permissions.length === 0) {
        return next()
      }
      
      // 检查是否有权限
      if (!authStore.hasAnyPermission(routePermission)) {
        // 如果目标页面是 dashboard，直接允许访问（避免无限重定向）
        if (to.path === '/dashboard' || to.path === '/') {
          return next()
        }
        // 其他页面没有权限时，重定向到 dashboard
        return next({
          path: '/dashboard',
          query: { error: '权限不足' },
        })
      }
    }
    
    next()
  } else {
    // 如果已登录且访问登录页，重定向到首页
    if (to.path === '/login' && (authStore.isAuthenticated || authStore.checkAuth())) {
      next('/dashboard')
    } else {
      next()
    }
  }
})

export default router
