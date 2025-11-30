import axios from 'axios'

// API 基础配置
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  // baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 添加 token 等认证信息
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

// 仪表盘 API
export const dashboardApi = {
  getMetrics: () => api.get('/dashboard/metrics'),
  getTodos: () => api.get('/dashboard/todos'),
  getRecentOrders: (limit = 3) => api.get('/dashboard/recent-orders', { params: { limit } }),
  getWarehouseAlerts: () => api.get('/dashboard/warehouse-alerts'),
}

// 订单 API
export const ordersApi = {
  getOrders: (params?: { keyword?: string; status?: string }) =>
    api.get('/orders', { params }),
  getOrderById: (id: string) => api.get(`/orders/${id}`),
  getSummary: (params?: { keyword?: string; status?: string }) =>
    api.get('/orders/summary', { params }),
  createOrder: (data: any) => api.post('/orders', data),
  updateOrder: (id: string, data: any) => api.put(`/orders/${id}`, data),
  deleteOrder: (id: string) => api.delete(`/orders/${id}`),
}

// 库存与物流 API
export const inventoryApi = {
  getWarehouses: () => api.get('/inventory/warehouses'),
  getRoutes: () => api.get('/inventory/routes'),
  getRouteById: (id: string) => api.get(`/inventory/routes/${id}`),
  updateRoute: (id: string, data: any) => api.put(`/inventory/routes/${id}`, data),
}

// 采购管理 API
export const procurementApi = {
  getOrders: (params?: { status?: string }) => api.get('/procurement/orders', { params }),
  getOrderById: (id: string) => api.get(`/procurement/orders/${id}`),
  getSummary: () => api.get('/procurement/summary'),
  createOrder: (data: any) => api.post('/procurement/orders', data),
  updateOrder: (id: string, data: any) => api.put(`/procurement/orders/${id}`, data),
}

// 财务结算 API
export const financeApi = {
  getBills: () => api.get('/finance/bills'),
  getSummary: () => api.get('/finance/summary'),
  createBill: (data: any) => api.post('/finance/bills', data),
  updateBill: (id: string, data: any) => api.put(`/finance/bills/${id}`, data),
}

// 客户与售后 API
export const customersApi = {
  getTickets: () => api.get('/customers/tickets'),
  getTicketById: (id: string) => api.get(`/customers/tickets/${id}`),
  getStatusDistribution: () => api.get('/customers/tickets/status-distribution'),
  createTicket: (data: any) => api.post('/customers/tickets', data),
  updateTicket: (id: string, data: any) => api.put(`/customers/tickets/${id}`, data),
}

// 报表中心 API
export const reportsApi = {
  getPresets: () => api.get('/reports/presets'),
  generateReport: (data: { presetId: string }) => api.post('/reports/generate', data),
  getReportById: (id: string) => api.get(`/reports/${id}`),
}

// 系统设置 API
export const settingsApi = {
  getRoles: () => api.get('/settings/roles'),
  createRole: (data: any) => api.post('/settings/roles', data),
  updateRole: (id: string, data: any) => api.put(`/settings/roles/${id}`, data),
  deleteRole: (id: string) => api.delete(`/settings/roles/${id}`),
}

// 用户管理 API
export const usersApi = {
  getUsers: (params?: { keyword?: string; status?: string; department?: string; roleId?: string }) =>
    api.get('/users', { params }),
  getUserById: (id: string) => api.get(`/users/${id}`),
  createUser: (data: any) => api.post('/users', data),
  updateUser: (id: string, data: any) => api.put(`/users/${id}`, data),
  deleteUser: (id: string) => api.delete(`/users/${id}`),
}

// 认证 API
export const authApi = {
  login: (data: { username: string; password: string }) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getUserInfo: () => api.get('/auth/user'),
}

export default api

