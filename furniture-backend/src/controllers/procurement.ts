import { Request, Response } from 'express'
import { db } from '../models/data.js'

export const getOrders = async (req: Request, res: Response) => {
  try {
    const { status } = req.query
    let filtered = await db.getPurchaseOrders()

    if (status && status !== 'all') {
      filtered = filtered.filter((order) => order.status === status)
    }

    res.json(filtered)
  } catch (error) {
    res.status(500).json({ error: '获取采购单失败', message: (error as Error).message })
  }
}

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const order = await db.getPurchaseOrderById(id)
    if (!order) {
      return res.status(404).json({ error: 'Purchase order not found' })
    }
    res.json(order)
  } catch (error) {
    res.status(500).json({ error: '获取采购单失败', message: (error as Error).message })
  }
}

export const getSummary = async (req: Request, res: Response) => {
  try {
    const orders = await db.getPurchaseOrders()
    const pendingAmount = orders
      .filter((order) => order.status !== 'completed')
      .reduce((sum, order) => sum + order.amount, 0)

    res.json({ pendingAmount })
  } catch (error) {
    res.status(500).json({ error: '获取采购汇总失败', message: (error as Error).message })
  }
}

export const createOrder = async (req: Request, res: Response) => {
  try {
    const newOrder = await db.createPurchaseOrder(req.body)
    res.status(201).json(newOrder)
  } catch (error) {
    res.status(500).json({ error: '创建采购单失败', message: (error as Error).message })
  }
}

export const updateOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const success = await db.updatePurchaseOrder(id, req.body)
    if (!success) {
      return res.status(404).json({ error: 'Purchase order not found' })
    }
    const order = await db.getPurchaseOrderById(id)
    res.json(order)
  } catch (error) {
    res.status(500).json({ error: '更新采购单失败', message: (error as Error).message })
  }
}

