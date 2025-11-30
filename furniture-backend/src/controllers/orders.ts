import { Request, Response } from 'express'
import { db } from '../models/data.js'
import { hasPermission } from '../utils/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'
import type { Order } from '../models/data.js'

export const getOrders = async (req: Request, res: Response) => {
  try {
    const { keyword, status } = req.query
    const userId = (req as any).userId
    let filtered = await db.getOrders()

    // 关键词搜索
    if (keyword) {
      const keywordLower = (keyword as string).toLowerCase()
      filtered = filtered.filter(
        (order) =>
          order.id.toLowerCase().includes(keywordLower) ||
          order.customer.toLowerCase().includes(keywordLower) ||
          order.channel.toLowerCase().includes(keywordLower)
      )
    }

    // 状态筛选
    if (status && status !== 'all') {
      filtered = filtered.filter((order) => order.status === status)
    }

    // 检查用户权限，如果没有财务权限，隐藏金额
    const user = userId ? await db.getUserById(userId) : null
    const canViewAmount = user && (user.username === 'admin' || hasPermission(user.roleId, PERMISSIONS.FINANCE_VIEW))
    
    if (!canViewAmount) {
      filtered = filtered.map(order => ({
        ...order,
        amount: 0, // 隐藏金额
      }))
    }

    res.json(filtered)
  } catch (error) {
    res.status(500).json({ error: '获取订单列表失败', message: (error as Error).message })
  }
}

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const userId = (req as any).userId
    const order = await db.getOrderById(id)
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    
    // 检查用户权限，如果没有财务权限，隐藏金额
    const user = userId ? await db.getUserById(userId) : null
    const canViewAmount = user && (user.username === 'admin' || hasPermission(user.roleId, PERMISSIONS.FINANCE_VIEW))
    
    if (!canViewAmount) {
      order.amount = 0
    }
    
    res.json(order)
  } catch (error) {
    res.status(500).json({ error: '获取订单失败', message: (error as Error).message })
  }
}

export const getSummary = async (req: Request, res: Response) => {
  try {
    const { keyword, status } = req.query
    const userId = (req as any).userId
    let filtered = await db.getOrders()

    if (keyword) {
      const keywordLower = (keyword as string).toLowerCase()
      filtered = filtered.filter(
        (order) =>
          order.id.toLowerCase().includes(keywordLower) ||
          order.customer.toLowerCase().includes(keywordLower) ||
          order.channel.toLowerCase().includes(keywordLower)
      )
    }

    if (status && status !== 'all') {
      filtered = filtered.filter((order) => order.status === status)
    }

    // 检查用户权限，如果没有财务权限，隐藏金额
    const user = userId ? await db.getUserById(userId) : null
    const canViewAmount = user && (user.username === 'admin' || hasPermission(user.roleId, PERMISSIONS.FINANCE_VIEW))
    
    const totalAmount = canViewAmount ? filtered.reduce((sum, order) => sum + order.amount, 0) : 0
    const pendingCount = filtered.filter((order) => order.status === 'pending').length
    const processingCount = filtered.filter((order) => order.status === 'processing').length
    const completedCount = filtered.filter((order) => order.status === 'completed').length

    res.json({
      totalAmount,
      pendingCount,
      processingCount,
      completedCount,
    })
  } catch (error) {
    res.status(500).json({ error: '获取订单汇总失败', message: (error as Error).message })
  }
}

export const createOrder = async (req: Request, res: Response) => {
  try {
    const newOrder = await db.createOrder(req.body)
    res.status(201).json(newOrder)
  } catch (error) {
    res.status(500).json({ error: '创建订单失败', message: (error as Error).message })
  }
}

export const updateOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const success = await db.updateOrder(id, req.body)
    if (!success) {
      return res.status(404).json({ error: 'Order not found' })
    }
    const order = await db.getOrderById(id)
    res.json(order)
  } catch (error) {
    res.status(500).json({ error: '更新订单失败', message: (error as Error).message })
  }
}

export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const success = await db.deleteOrder(id)
    if (!success) {
      return res.status(404).json({ error: 'Order not found' })
    }
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: '删除订单失败', message: (error as Error).message })
  }
}

