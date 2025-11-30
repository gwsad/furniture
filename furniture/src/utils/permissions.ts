// 权限常量定义（与后端保持一致）
export const PERMISSIONS = {
  // 仪表盘
  DASHBOARD_VIEW: 'dashboard:view',
  
  // 订单管理
  ORDERS_VIEW: 'orders:view',
  ORDERS_CREATE: 'orders:create',
  ORDERS_EDIT: 'orders:edit',
  ORDERS_DELETE: 'orders:delete',
  
  // 库存与物流
  INVENTORY_VIEW: 'inventory:view',
  INVENTORY_EDIT: 'inventory:edit',
  
  // 采购管理
  PROCUREMENT_VIEW: 'procurement:view',
  PROCUREMENT_CREATE: 'procurement:create',
  PROCUREMENT_EDIT: 'procurement:edit',
  
  // 财务结算（金额相关，需要管理员权限）
  FINANCE_VIEW: 'finance:view',
  FINANCE_CREATE: 'finance:create',
  FINANCE_EDIT: 'finance:edit',
  
  // 客户与售后
  CUSTOMERS_VIEW: 'customers:view',
  CUSTOMERS_EDIT: 'customers:edit',
  
  // 报表中心
  REPORTS_VIEW: 'reports:view',
  REPORTS_GENERATE: 'reports:generate',
  
  // 系统设置（仅管理员）
  SETTINGS_VIEW: 'settings:view',
  SETTINGS_EDIT: 'settings:edit',
  USERS_MANAGE: 'users:manage',
} as const

// 路由权限映射
export const ROUTE_PERMISSIONS: Record<string, string[]> = {
  dashboard: [PERMISSIONS.DASHBOARD_VIEW],
  orders: [PERMISSIONS.ORDERS_VIEW],
  inventory: [PERMISSIONS.INVENTORY_VIEW],
  procurement: [PERMISSIONS.PROCUREMENT_VIEW],
  finance: [PERMISSIONS.FINANCE_VIEW],
  customers: [PERMISSIONS.CUSTOMERS_VIEW],
  reports: [PERMISSIONS.REPORTS_VIEW],
  settings: [PERMISSIONS.SETTINGS_VIEW],
}

