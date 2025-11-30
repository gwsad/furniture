import { query } from '../utils/db.js'
import type { RowDataPacket, ResultSetHeader } from 'mysql2'

// 仪表盘指标
export interface DashboardMetric {
  id: string
  title: string
  value: string
  change: number
}

// 待办事项
export interface Todo {
  id: string
  title: string
  owner: string
  deadline: string
}

// 订单
export interface Order {
  id: string
  customer: string
  amount: number
  status: 'pending' | 'processing' | 'completed'
  createdAt: string
  channel: string
  deliveryStatus: string
}

// 仓库库存
export interface WarehouseStock {
  warehouse: string
  manager: string
  sku: number
  safetyRate: number
  turnoverDays: number
}

// 物流路线
export interface LogisticsRoute {
  id: string
  orderId: string
  customer: string
  status: string
  driver: string
  estimatedArrival: string
  points: Array<{
    lng: number
    lat: number
    label: string
  }>
}

// 采购单
export interface PurchaseOrder {
  id: string
  supplier: string
  amount: number
  status: 'pending' | 'processing' | 'completed'
  expectedDate: string
  buyer: string
}

// 财务账单
export interface FinanceBill {
  id: string
  type: 'receivable' | 'payable'
  partner: string
  amount: number
  dueDate: string
  status: 'pending' | 'processing' | 'completed'
}

// 财务汇总
export interface FinanceSummary {
  revenue: number
  cost: number
  grossMargin: number
  cashBalance: number
}

// 售后工单
export interface ServiceTicket {
  id: string
  customer: string
  type: string
  status: 'pending' | 'processing' | 'completed'
  assignedTo: string
  createdAt: string
}

// 报表预设
export interface ReportPreset {
  id: string
  title: string
  dimensions: string[]
  measures: string[]
  schedule: string
}

// 角色模板
export interface RoleTemplate {
  id: string
  name: string
  permissions: string[]
  remark: string
}

// 用户
export interface User {
  id: string
  username: string
  password?: string  // 查询列表时不返回密码
  name: string
  email?: string
  phone?: string
  roleId?: string
  department?: string
  status: 'active' | 'inactive'
  avatar?: string
  createdAt: string
  updatedAt: string
}

// MySQL 数据库操作类
class Database {
  // 仪表盘指标
  async getDashboardMetrics(): Promise<DashboardMetric[]> {
    const results = await query('SELECT id, title, value, change_value as `change` FROM dashboard_metrics') as RowDataPacket[]
    return results.map(row => ({
      id: row.id,
      title: row.title,
      value: row.value,
      change: Number(row.change)
    }))
  }

  // 待办事项
  async getDashboardTodos(): Promise<Todo[]> {
    const results = await query('SELECT id, title, owner, deadline FROM dashboard_todos ORDER BY deadline') as RowDataPacket[]
    return results.map(row => ({
      id: row.id,
      title: row.title,
      owner: row.owner,
      deadline: row.deadline
    }))
  }

  // 订单
  async getOrders(): Promise<Order[]> {
    const results = await query('SELECT id, customer, amount, status, channel, delivery_status as deliveryStatus, created_at as createdAt FROM orders ORDER BY created_at DESC') as RowDataPacket[]
    return results.map(row => ({
      id: row.id,
      customer: row.customer,
      amount: Number(row.amount),
      status: row.status,
      channel: row.channel,
      deliveryStatus: row.deliveryStatus,
      createdAt: row.createdAt
    }))
  }

  async getOrderById(id: string): Promise<Order | null> {
    const results = await query('SELECT id, customer, amount, status, channel, delivery_status as deliveryStatus, created_at as createdAt FROM orders WHERE id = ?', [id]) as RowDataPacket[]
    if (results.length === 0) return null
    const row = results[0]
    return {
      id: row.id,
      customer: row.customer,
      amount: Number(row.amount),
      status: row.status,
      channel: row.channel,
      deliveryStatus: row.deliveryStatus,
      createdAt: row.createdAt
    }
  }

  async createOrder(order: Omit<Order, 'id' | 'createdAt'>): Promise<Order> {
    const id = `SO-${Date.now()}`
    const createdAt = new Date().toISOString().slice(0, 16).replace('T', ' ')
    await query(
      'INSERT INTO orders (id, customer, amount, status, channel, delivery_status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, order.customer, order.amount, order.status, order.channel, order.deliveryStatus, createdAt]
    )
    return { id, ...order, createdAt }
  }

  async updateOrder(id: string, updates: Partial<Omit<Order, 'id'>>): Promise<boolean> {
    const fields: string[] = []
    const values: any[] = []
    
    if (updates.customer !== undefined) {
      fields.push('customer = ?')
      values.push(updates.customer)
    }
    if (updates.amount !== undefined) {
      fields.push('amount = ?')
      values.push(updates.amount)
    }
    if (updates.status !== undefined) {
      fields.push('status = ?')
      values.push(updates.status)
    }
    if (updates.channel !== undefined) {
      fields.push('channel = ?')
      values.push(updates.channel)
    }
    if (updates.deliveryStatus !== undefined) {
      fields.push('delivery_status = ?')
      values.push(updates.deliveryStatus)
    }
    
    if (fields.length === 0) return false
    
    values.push(id)
    const result = await query(
      `UPDATE orders SET ${fields.join(', ')} WHERE id = ?`,
      values
    ) as ResultSetHeader
    return result.affectedRows > 0
  }

  async deleteOrder(id: string): Promise<boolean> {
    const result = await query('DELETE FROM orders WHERE id = ?', [id]) as ResultSetHeader
    return result.affectedRows > 0
  }

  // 仓库库存
  async getWarehouseStock(): Promise<WarehouseStock[]> {
    const results = await query('SELECT warehouse, manager, sku, safety_rate as safetyRate, turnover_days as turnoverDays FROM warehouse_stock') as RowDataPacket[]
    return results.map(row => ({
      warehouse: row.warehouse,
      manager: row.manager,
      sku: row.sku,
      safetyRate: Number(row.safetyRate),
      turnoverDays: row.turnoverDays
    }))
  }

  // 物流路线
  async getLogisticsRoutes(): Promise<LogisticsRoute[]> {
    const routes = await query('SELECT id, order_id as orderId, customer, status, driver, estimated_arrival as estimatedArrival FROM logistics_routes') as RowDataPacket[]
    
    const routesWithPoints = await Promise.all(routes.map(async (route) => {
      const points = await query(
        'SELECT lng, lat, label FROM logistics_route_points WHERE route_id = ? ORDER BY sort_order',
        [route.id]
      ) as RowDataPacket[]
      
      return {
        id: route.id,
        orderId: route.orderId,
        customer: route.customer,
        status: route.status,
        driver: route.driver,
        estimatedArrival: route.estimatedArrival,
        points: points.map(p => ({
          lng: Number(p.lng),
          lat: Number(p.lat),
          label: p.label
        }))
      }
    }))
    
    return routesWithPoints
  }

  // 采购单
  async getPurchaseOrders(): Promise<PurchaseOrder[]> {
    const results = await query('SELECT id, supplier, amount, status, expected_date as expectedDate, buyer FROM purchase_orders ORDER BY expected_date DESC') as RowDataPacket[]
    return results.map(row => ({
      id: row.id,
      supplier: row.supplier,
      amount: Number(row.amount),
      status: row.status,
      expectedDate: row.expectedDate,
      buyer: row.buyer
    }))
  }

  // 财务账单
  async getFinanceBills(): Promise<FinanceBill[]> {
    const results = await query('SELECT id, type, partner, amount, due_date as dueDate, status FROM finance_bills ORDER BY due_date') as RowDataPacket[]
    return results.map(row => ({
      id: row.id,
      type: row.type,
      partner: row.partner,
      amount: Number(row.amount),
      dueDate: row.dueDate,
      status: row.status
    }))
  }

  // 财务汇总
  async getFinanceSummary(): Promise<FinanceSummary> {
    const results = await query('SELECT revenue, cost, gross_margin as grossMargin, cash_balance as cashBalance FROM finance_summary WHERE summary_date = CURDATE() LIMIT 1') as RowDataPacket[]
    if (results.length === 0) {
      // 如果没有当天的数据，返回默认值或最新数据
      const latest = await query('SELECT revenue, cost, gross_margin as grossMargin, cash_balance as cashBalance FROM finance_summary ORDER BY summary_date DESC LIMIT 1') as RowDataPacket[]
      if (latest.length > 0) {
        return {
          revenue: Number(latest[0].revenue),
          cost: Number(latest[0].cost),
          grossMargin: Number(latest[0].grossMargin),
          cashBalance: Number(latest[0].cashBalance)
        }
      }
      return { revenue: 0, cost: 0, grossMargin: 0, cashBalance: 0 }
    }
    const row = results[0]
    return {
      revenue: Number(row.revenue),
      cost: Number(row.cost),
      grossMargin: Number(row.grossMargin),
      cashBalance: Number(row.cashBalance)
    }
  }

  // 售后工单
  async getServiceTickets(): Promise<ServiceTicket[]> {
    const results = await query('SELECT id, customer, type, status, assigned_to as assignedTo, created_at as createdAt FROM service_tickets ORDER BY created_at DESC') as RowDataPacket[]
    return results.map(row => ({
      id: row.id,
      customer: row.customer,
      type: row.type,
      status: row.status,
      assignedTo: row.assignedTo,
      createdAt: row.createdAt
    }))
  }

  // 报表预设
  async getReportPresets(): Promise<ReportPreset[]> {
    const results = await query('SELECT id, title, dimensions, measures, schedule FROM report_presets') as RowDataPacket[]
    return results.map(row => ({
      id: row.id,
      title: row.title,
      dimensions: JSON.parse(row.dimensions),
      measures: JSON.parse(row.measures),
      schedule: row.schedule
    }))
  }

  // 角色模板
  async getRoleTemplates(): Promise<RoleTemplate[]> {
    const results = await query('SELECT id, name, permissions, remark FROM role_templates') as RowDataPacket[]
    return results.map(row => ({
      id: row.id,
      name: row.name,
      permissions: JSON.parse(row.permissions),
      remark: row.remark
    }))
  }

  async getRoleTemplateById(id: string): Promise<RoleTemplate | null> {
    const results = await query('SELECT id, name, permissions, remark FROM role_templates WHERE id = ?', [id]) as RowDataPacket[]
    if (results.length === 0) return null
    const row = results[0]
    try {
      // 尝试解析 JSON，如果失败则返回空数组
      let permissions: string[] = []
      if (row.permissions) {
        if (typeof row.permissions === 'string') {
          permissions = JSON.parse(row.permissions)
        } else if (Array.isArray(row.permissions)) {
          permissions = row.permissions
        }
      }
      return {
        id: row.id,
        name: row.name,
        permissions,
        remark: row.remark
      }
    } catch (error) {
      console.error('解析角色权限失败:', error, row.permissions)
      return {
        id: row.id,
        name: row.name,
        permissions: [],
        remark: row.remark
      }
    }
  }

  async createRoleTemplate(role: Omit<RoleTemplate, 'id'>): Promise<RoleTemplate> {
    const id = `role-${Date.now()}`
    await query(
      'INSERT INTO role_templates (id, name, permissions, remark) VALUES (?, ?, ?, ?)',
      [id, role.name, JSON.stringify(role.permissions), role.remark || null]
    )
    return { id, ...role }
  }

  async updateRoleTemplate(id: string, updates: Partial<Omit<RoleTemplate, 'id'>>): Promise<boolean> {
    const fields: string[] = []
    const values: any[] = []
    
    if (updates.name !== undefined) {
      fields.push('name = ?')
      values.push(updates.name)
    }
    if (updates.permissions !== undefined) {
      fields.push('permissions = ?')
      values.push(JSON.stringify(updates.permissions))
    }
    if (updates.remark !== undefined) {
      fields.push('remark = ?')
      values.push(updates.remark)
    }
    
    if (fields.length === 0) return false
    
    values.push(id)
    const result = await query(
      `UPDATE role_templates SET ${fields.join(', ')} WHERE id = ?`,
      values
    ) as ResultSetHeader
    return result.affectedRows > 0
  }

  async deleteRoleTemplate(id: string): Promise<boolean> {
    const result = await query('DELETE FROM role_templates WHERE id = ?', [id]) as ResultSetHeader
    return result.affectedRows > 0
  }

  // 采购单额外方法
  async getPurchaseOrderById(id: string): Promise<PurchaseOrder | null> {
    const results = await query('SELECT id, supplier, amount, status, expected_date as expectedDate, buyer FROM purchase_orders WHERE id = ?', [id]) as RowDataPacket[]
    if (results.length === 0) return null
    const row = results[0]
    return {
      id: row.id,
      supplier: row.supplier,
      amount: Number(row.amount),
      status: row.status,
      expectedDate: row.expectedDate,
      buyer: row.buyer
    }
  }

  async createPurchaseOrder(order: Omit<PurchaseOrder, 'id'>): Promise<PurchaseOrder> {
    const id = `PO-${Date.now()}`
    await query(
      'INSERT INTO purchase_orders (id, supplier, amount, status, expected_date, buyer) VALUES (?, ?, ?, ?, ?, ?)',
      [id, order.supplier, order.amount, order.status, order.expectedDate, order.buyer]
    )
    return { id, ...order }
  }

  async updatePurchaseOrder(id: string, updates: Partial<Omit<PurchaseOrder, 'id'>>): Promise<boolean> {
    const fields: string[] = []
    const values: any[] = []
    
    if (updates.supplier !== undefined) {
      fields.push('supplier = ?')
      values.push(updates.supplier)
    }
    if (updates.amount !== undefined) {
      fields.push('amount = ?')
      values.push(updates.amount)
    }
    if (updates.status !== undefined) {
      fields.push('status = ?')
      values.push(updates.status)
    }
    if (updates.expectedDate !== undefined) {
      fields.push('expected_date = ?')
      values.push(updates.expectedDate)
    }
    if (updates.buyer !== undefined) {
      fields.push('buyer = ?')
      values.push(updates.buyer)
    }
    
    if (fields.length === 0) return false
    
    values.push(id)
    const result = await query(
      `UPDATE purchase_orders SET ${fields.join(', ')} WHERE id = ?`,
      values
    ) as ResultSetHeader
    return result.affectedRows > 0
  }

  // 财务账单额外方法
  async getFinanceBillById(id: string): Promise<FinanceBill | null> {
    const results = await query('SELECT id, type, partner, amount, due_date as dueDate, status FROM finance_bills WHERE id = ?', [id]) as RowDataPacket[]
    if (results.length === 0) return null
    const row = results[0]
    return {
      id: row.id,
      type: row.type,
      partner: row.partner,
      amount: Number(row.amount),
      dueDate: row.dueDate,
      status: row.status
    }
  }

  async createFinanceBill(bill: Omit<FinanceBill, 'id'>): Promise<FinanceBill> {
    const id = `${bill.type === 'receivable' ? 'AR' : 'AP'}-${Date.now()}`
    await query(
      'INSERT INTO finance_bills (id, type, partner, amount, due_date, status) VALUES (?, ?, ?, ?, ?, ?)',
      [id, bill.type, bill.partner, bill.amount, bill.dueDate, bill.status]
    )
    return { id, ...bill }
  }

  async updateFinanceBill(id: string, updates: Partial<Omit<FinanceBill, 'id'>>): Promise<boolean> {
    const fields: string[] = []
    const values: any[] = []
    
    if (updates.type !== undefined) {
      fields.push('type = ?')
      values.push(updates.type)
    }
    if (updates.partner !== undefined) {
      fields.push('partner = ?')
      values.push(updates.partner)
    }
    if (updates.amount !== undefined) {
      fields.push('amount = ?')
      values.push(updates.amount)
    }
    if (updates.dueDate !== undefined) {
      fields.push('due_date = ?')
      values.push(updates.dueDate)
    }
    if (updates.status !== undefined) {
      fields.push('status = ?')
      values.push(updates.status)
    }
    
    if (fields.length === 0) return false
    
    values.push(id)
    const result = await query(
      `UPDATE finance_bills SET ${fields.join(', ')} WHERE id = ?`,
      values
    ) as ResultSetHeader
    return result.affectedRows > 0
  }

  // 售后工单额外方法
  async getServiceTicketById(id: string): Promise<ServiceTicket | null> {
    const results = await query('SELECT id, customer, type, status, assigned_to as assignedTo, created_at as createdAt FROM service_tickets WHERE id = ?', [id]) as RowDataPacket[]
    if (results.length === 0) return null
    const row = results[0]
    return {
      id: row.id,
      customer: row.customer,
      type: row.type,
      status: row.status,
      assignedTo: row.assignedTo,
      createdAt: row.createdAt
    }
  }

  async createServiceTicket(ticket: Omit<ServiceTicket, 'id' | 'createdAt'>): Promise<ServiceTicket> {
    const id = `AS-${Date.now()}`
    const createdAt = new Date().toISOString().slice(0, 16).replace('T', ' ')
    await query(
      'INSERT INTO service_tickets (id, customer, type, status, assigned_to, created_at) VALUES (?, ?, ?, ?, ?, ?)',
      [id, ticket.customer, ticket.type, ticket.status, ticket.assignedTo, createdAt]
    )
    return { id, ...ticket, createdAt }
  }

  async updateServiceTicket(id: string, updates: Partial<Omit<ServiceTicket, 'id' | 'createdAt'>>): Promise<boolean> {
    const fields: string[] = []
    const values: any[] = []
    
    if (updates.customer !== undefined) {
      fields.push('customer = ?')
      values.push(updates.customer)
    }
    if (updates.type !== undefined) {
      fields.push('type = ?')
      values.push(updates.type)
    }
    if (updates.status !== undefined) {
      fields.push('status = ?')
      values.push(updates.status)
    }
    if (updates.assignedTo !== undefined) {
      fields.push('assigned_to = ?')
      values.push(updates.assignedTo)
    }
    
    if (fields.length === 0) return false
    
    values.push(id)
    const result = await query(
      `UPDATE service_tickets SET ${fields.join(', ')} WHERE id = ?`,
      values
    ) as ResultSetHeader
    return result.affectedRows > 0
  }

  // 物流路线额外方法
  async getLogisticsRouteById(id: string): Promise<LogisticsRoute | null> {
    const routes = await query('SELECT id, order_id as orderId, customer, status, driver, estimated_arrival as estimatedArrival FROM logistics_routes WHERE id = ?', [id]) as RowDataPacket[]
    if (routes.length === 0) return null
    
    const route = routes[0]
    const points = await query(
      'SELECT lng, lat, label FROM logistics_route_points WHERE route_id = ? ORDER BY sort_order',
      [id]
    ) as RowDataPacket[]
    
    return {
      id: route.id,
      orderId: route.orderId,
      customer: route.customer,
      status: route.status,
      driver: route.driver,
      estimatedArrival: route.estimatedArrival,
      points: points.map(p => ({
        lng: Number(p.lng),
        lat: Number(p.lat),
        label: p.label
      }))
    }
  }

  async updateLogisticsRoute(id: string, updates: Partial<Omit<LogisticsRoute, 'id' | 'points'>>): Promise<boolean> {
    const fields: string[] = []
    const values: any[] = []
    
    if (updates.orderId !== undefined) {
      fields.push('order_id = ?')
      values.push(updates.orderId)
    }
    if (updates.customer !== undefined) {
      fields.push('customer = ?')
      values.push(updates.customer)
    }
    if (updates.status !== undefined) {
      fields.push('status = ?')
      values.push(updates.status)
    }
    if (updates.driver !== undefined) {
      fields.push('driver = ?')
      values.push(updates.driver)
    }
    if (updates.estimatedArrival !== undefined) {
      fields.push('estimated_arrival = ?')
      values.push(updates.estimatedArrival)
    }
    
    if (fields.length === 0) return false
    
    values.push(id)
    const result = await query(
      `UPDATE logistics_routes SET ${fields.join(', ')} WHERE id = ?`,
      values
    ) as ResultSetHeader
    return result.affectedRows > 0
  }

  // 报表预设额外方法
  async getReportPresetById(id: string): Promise<ReportPreset | null> {
    const results = await query('SELECT id, title, dimensions, measures, schedule FROM report_presets WHERE id = ?', [id]) as RowDataPacket[]
    if (results.length === 0) return null
    const row = results[0]
    return {
      id: row.id,
      title: row.title,
      dimensions: JSON.parse(row.dimensions),
      measures: JSON.parse(row.measures),
      schedule: row.schedule
    }
  }

  // 用户相关方法
  async getUsers(): Promise<User[]> {
    const results = await query(
      'SELECT id, username, name, email, phone, role_id as roleId, department, status, avatar, created_at as createdAt, updated_at as updatedAt FROM users ORDER BY created_at DESC'
    ) as RowDataPacket[]
    return results.map(row => ({
      id: row.id,
      username: row.username,
      name: row.name,
      email: row.email || undefined,
      phone: row.phone || undefined,
      roleId: row.roleId || undefined,
      department: row.department || undefined,
      status: row.status,
      avatar: row.avatar || undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt
    }))
  }

  async getUserById(id: string): Promise<User | null> {
    const results = await query(
      'SELECT id, username, name, email, phone, role_id as roleId, department, status, avatar, created_at as createdAt, updated_at as updatedAt FROM users WHERE id = ?',
      [id]
    ) as RowDataPacket[]
    if (results.length === 0) return null
    const row = results[0]
    return {
      id: row.id,
      username: row.username,
      name: row.name,
      email: row.email || undefined,
      phone: row.phone || undefined,
      roleId: row.roleId || undefined,
      department: row.department || undefined,
      status: row.status,
      avatar: row.avatar || undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt
    }
  }

  async getUserByUsername(username: string): Promise<User | null> {
    const results = await query(
      'SELECT id, username, password, name, email, phone, role_id as roleId, department, status, avatar, created_at as createdAt, updated_at as updatedAt FROM users WHERE username = ?',
      [username]
    ) as RowDataPacket[]
    if (results.length === 0) return null
    const row = results[0]
    return {
      id: row.id,
      username: row.username,
      password: row.password,
      name: row.name,
      email: row.email || undefined,
      phone: row.phone || undefined,
      roleId: row.roleId || undefined,
      department: row.department || undefined,
      status: row.status,
      avatar: row.avatar || undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt
    }
  }

  async createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const id = `user-${Date.now()}`
    await query(
      'INSERT INTO users (id, username, password, name, email, phone, role_id, department, status, avatar) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, user.username, user.password || '', user.name, user.email || null, user.phone || null, user.roleId || null, user.department || null, user.status, user.avatar || null]
    )
    const created = await this.getUserById(id)
    if (!created) throw new Error('创建用户失败')
    return created
  }

  async updateUser(id: string, updates: Partial<Omit<User, 'id' | 'username' | 'createdAt' | 'updatedAt'>>): Promise<boolean> {
    const fields: string[] = []
    const values: any[] = []
    
    if (updates.name !== undefined) {
      fields.push('name = ?')
      values.push(updates.name)
    }
    if (updates.password !== undefined) {
      fields.push('password = ?')
      values.push(updates.password)
    }
    if (updates.email !== undefined) {
      fields.push('email = ?')
      values.push(updates.email || null)
    }
    if (updates.phone !== undefined) {
      fields.push('phone = ?')
      values.push(updates.phone || null)
    }
    if (updates.roleId !== undefined) {
      fields.push('role_id = ?')
      values.push(updates.roleId || null)
    }
    if (updates.department !== undefined) {
      fields.push('department = ?')
      values.push(updates.department || null)
    }
    if (updates.status !== undefined) {
      fields.push('status = ?')
      values.push(updates.status)
    }
    if (updates.avatar !== undefined) {
      fields.push('avatar = ?')
      values.push(updates.avatar || null)
    }
    
    if (fields.length === 0) return false
    
    values.push(id)
    const result = await query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    ) as ResultSetHeader
    return result.affectedRows > 0
  }

  async deleteUser(id: string): Promise<boolean> {
    const result = await query('DELETE FROM users WHERE id = ?', [id]) as ResultSetHeader
    return result.affectedRows > 0
  }
}

export const db = new Database()

