// 权限常量定义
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

// 角色权限配置
export const ROLE_PERMISSIONS: Record<string, string[]> = {
  // 管理员：所有权限
  admin: Object.values(PERMISSIONS),
  
  // 管理员角色（role-admin）
  'role-admin': Object.values(PERMISSIONS),
  
  // 员工角色（role-employee）：不能看到金额相关数据
  'role-employee': [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.ORDERS_CREATE,
    PERMISSIONS.ORDERS_EDIT,
    PERMISSIONS.INVENTORY_VIEW,
    PERMISSIONS.CUSTOMERS_VIEW,
    PERMISSIONS.CUSTOMERS_EDIT,
    // 不包含财务、采购、报表、设置相关权限
  ],
  
  // 运营管理员（保留原有角色）
  'role-ops': [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.ORDERS_CREATE,
    PERMISSIONS.ORDERS_EDIT,
    PERMISSIONS.ORDERS_DELETE,
    PERMISSIONS.INVENTORY_VIEW,
    PERMISSIONS.INVENTORY_EDIT,
    PERMISSIONS.PROCUREMENT_VIEW,
    PERMISSIONS.PROCUREMENT_CREATE,
    PERMISSIONS.PROCUREMENT_EDIT,
    PERMISSIONS.CUSTOMERS_VIEW,
    PERMISSIONS.CUSTOMERS_EDIT,
  ],
  
  // 财务专员
  'role-finance': [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.FINANCE_VIEW,
    PERMISSIONS.FINANCE_CREATE,
    PERMISSIONS.FINANCE_EDIT,
    PERMISSIONS.REPORTS_VIEW,
    PERMISSIONS.REPORTS_GENERATE,
  ],
  
  // 售后客服
  'role-service': [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.CUSTOMERS_VIEW,
    PERMISSIONS.CUSTOMERS_EDIT,
  ],
}

// 检查用户是否有权限
export function hasPermission(userRoleId: string | undefined, permission: string): boolean {
  if (!userRoleId) return false
  
  // admin 用户拥有所有权限
  if (userRoleId === 'admin' || userRoleId === 'role-admin') {
    return true
  }
  
  const permissions = ROLE_PERMISSIONS[userRoleId] || []
  return permissions.includes(permission)
}

// 检查用户是否有任意一个权限
export function hasAnyPermission(userRoleId: string | undefined, permissions: string[]): boolean {
  return permissions.some(permission => hasPermission(userRoleId, permission))
}

// 检查用户是否有所有权限
export function hasAllPermissions(userRoleId: string | undefined, permissions: string[]): boolean {
  return permissions.every(permission => hasPermission(userRoleId, permission))
}

