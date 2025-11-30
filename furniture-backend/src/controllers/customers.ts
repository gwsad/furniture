import { Request, Response } from 'express'
import { db } from '../models/data.js'

export const getTickets = async (req: Request, res: Response) => {
  try {
    const tickets = await db.getServiceTickets()
    res.json(tickets)
  } catch (error) {
    res.status(500).json({ error: '获取售后工单失败', message: (error as Error).message })
  }
}

export const getTicketById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const ticket = await db.getServiceTicketById(id)
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' })
    }
    res.json(ticket)
  } catch (error) {
    res.status(500).json({ error: '获取售后工单失败', message: (error as Error).message })
  }
}

export const getStatusDistribution = async (req: Request, res: Response) => {
  try {
    const tickets = await db.getServiceTickets()
    const distribution = tickets.reduce(
      (acc, ticket) => {
        const key = ticket.status as 'pending' | 'processing' | 'completed'
        acc[key] = (acc[key] ?? 0) + 1
        return acc
      },
      { pending: 0, processing: 0, completed: 0 } as Record<'pending' | 'processing' | 'completed', number>
    )
    res.json(distribution)
  } catch (error) {
    res.status(500).json({ error: '获取状态分布失败', message: (error as Error).message })
  }
}

export const createTicket = async (req: Request, res: Response) => {
  try {
    const newTicket = await db.createServiceTicket(req.body)
    res.status(201).json(newTicket)
  } catch (error) {
    res.status(500).json({ error: '创建售后工单失败', message: (error as Error).message })
  }
}

export const updateTicket = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const success = await db.updateServiceTicket(id, req.body)
    if (!success) {
      return res.status(404).json({ error: 'Ticket not found' })
    }
    const ticket = await db.getServiceTicketById(id)
    res.json(ticket)
  } catch (error) {
    res.status(500).json({ error: '更新售后工单失败', message: (error as Error).message })
  }
}

