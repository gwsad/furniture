import { Request, Response } from 'express'
import { db } from '../models/data.js'
import { hasPermission } from '../utils/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'

export const getMetrics = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId
    let metrics = await db.getDashboardMetrics()
    
    // 检查用户权限，如果没有财务权限，隐藏金额相关的指标
    if (userId) {
      const user = await db.getUserById(userId)
      const canViewAmount = user && (user.username === 'admin' || hasPermission(user.roleId, PERMISSIONS.FINANCE_VIEW))
      if (!canViewAmount) {
        // 隐藏金额相关指标，只保留数量类指标
        metrics = metrics.filter(metric => 
          metric.id === 'inventory-alert' || 
          metric.id === 'shipment-pending'
        )
      }
    }
    
    res.json(metrics)
  } catch (error) {
    res.status(500).json({ error: '获取指标失败', message: (error as Error).message })
  }
}

export const getTodos = async (req: Request, res: Response) => {
  try {
    const todos = await db.getDashboardTodos()
    res.json(todos)
  } catch (error) {
    res.status(500).json({ error: '获取待办事项失败', message: (error as Error).message })
  }
}

export const getRecentOrders = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 3
    const userId = (req as any).userId
    const orders = await db.getOrders()
    let recentOrders = orders.slice(0, limit)
    
    // 检查用户权限，如果没有财务权限，隐藏金额
    if (userId) {
      const user = await db.getUserById(userId)
      const canViewAmount = user && (user.username === 'admin' || hasPermission(user.roleId, PERMISSIONS.FINANCE_VIEW))
      if (!canViewAmount) {
        recentOrders = recentOrders.map(order => ({
          ...order,
          amount: 0,
        }))
      }
    }
    
    res.json(recentOrders)
  } catch (error) {
    res.status(500).json({ error: '获取订单失败', message: (error as Error).message })
  }
}

export const getWarehouseAlerts = async (req: Request, res: Response) => {
  try {
    const stock = await db.getWarehouseStock()
    const alerts = stock.filter((item) => item.safetyRate < 0.8)
    res.json(alerts)
  } catch (error) {
    res.status(500).json({ error: '获取库存预警失败', message: (error as Error).message })
  }
}

