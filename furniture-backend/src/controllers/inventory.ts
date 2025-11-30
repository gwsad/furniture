import { Request, Response } from 'express'
import { db } from '../models/data.js'

export const getWarehouses = async (req: Request, res: Response) => {
  try {
    const warehouses = await db.getWarehouseStock()
    res.json(warehouses)
  } catch (error) {
    res.status(500).json({ error: '获取仓库信息失败', message: (error as Error).message })
  }
}

export const getRoutes = async (req: Request, res: Response) => {
  try {
    const routes = await db.getLogisticsRoutes()
    res.json(routes)
  } catch (error) {
    res.status(500).json({ error: '获取物流路线失败', message: (error as Error).message })
  }
}

export const getRouteById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const route = await db.getLogisticsRouteById(id)
    if (!route) {
      return res.status(404).json({ error: 'Route not found' })
    }
    res.json(route)
  } catch (error) {
    res.status(500).json({ error: '获取物流路线失败', message: (error as Error).message })
  }
}

export const updateRoute = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const success = await db.updateLogisticsRoute(id, req.body)
    if (!success) {
      return res.status(404).json({ error: 'Route not found' })
    }
    const route = await db.getLogisticsRouteById(id)
    res.json(route)
  } catch (error) {
    res.status(500).json({ error: '更新物流路线失败', message: (error as Error).message })
  }
}

