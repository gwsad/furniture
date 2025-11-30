import { Request, Response } from 'express'
import { db } from '../models/data.js'

export const getBills = async (req: Request, res: Response) => {
  try {
    const bills = await db.getFinanceBills()
    res.json(bills)
  } catch (error) {
    res.status(500).json({ error: '获取财务账单失败', message: (error as Error).message })
  }
}

export const getSummary = async (req: Request, res: Response) => {
  try {
    const bills = await db.getFinanceBills()
    const summary = await db.getFinanceSummary()

    const receivableTotal = bills
      .filter((bill) => bill.type === 'receivable')
      .reduce((sum, bill) => sum + bill.amount, 0)

    const payableTotal = bills
      .filter((bill) => bill.type === 'payable')
      .reduce((sum, bill) => sum + bill.amount, 0)

    const netCashflow = summary.revenue - summary.cost

    res.json({
      ...summary,
      receivableTotal,
      payableTotal,
      netCashflow,
    })
  } catch (error) {
    res.status(500).json({ error: '获取财务汇总失败', message: (error as Error).message })
  }
}

export const createBill = async (req: Request, res: Response) => {
  try {
    const newBill = await db.createFinanceBill(req.body)
    res.status(201).json(newBill)
  } catch (error) {
    res.status(500).json({ error: '创建财务账单失败', message: (error as Error).message })
  }
}

export const updateBill = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const success = await db.updateFinanceBill(id, req.body)
    if (!success) {
      return res.status(404).json({ error: 'Bill not found' })
    }
    const bill = await db.getFinanceBillById(id)
    res.json(bill)
  } catch (error) {
    res.status(500).json({ error: '更新财务账单失败', message: (error as Error).message })
  }
}

