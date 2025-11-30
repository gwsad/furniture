import { Request, Response } from 'express'
import { db } from '../models/data.js'

export const getPresets = async (req: Request, res: Response) => {
  try {
    const presets = await db.getReportPresets()
    res.json(presets)
  } catch (error) {
    res.status(500).json({ error: '获取报表预设失败', message: (error as Error).message })
  }
}

export const generateReport = async (req: Request, res: Response) => {
  try {
    const { presetId } = req.body
    const preset = await db.getReportPresetById(presetId)
    if (!preset) {
      return res.status(404).json({ error: 'Report preset not found' })
    }

    // 模拟生成报表
    const report = {
      id: `report-${Date.now()}`,
      presetId,
      title: preset.title,
      generatedAt: new Date().toISOString(),
      data: {
        message: '报表数据生成成功（模拟）',
      },
    }

    res.status(201).json(report)
  } catch (error) {
    res.status(500).json({ error: '生成报表失败', message: (error as Error).message })
  }
}

export const getReportById = (req: Request, res: Response) => {
  const { id } = req.params
  // 这里应该从数据库获取，暂时返回模拟数据
  res.json({
    id,
    message: '报表详情（模拟数据）',
  })
}

