import { Request, Response } from 'express'
import { db } from '../models/data.js'

export const getRoles = async (req: Request, res: Response) => {
  try {
    const roles = await db.getRoleTemplates()
    res.json(roles)
  } catch (error) {
    res.status(500).json({ error: '获取角色模板失败', message: (error as Error).message })
  }
}

export const createRole = async (req: Request, res: Response) => {
  try {
    const newRole = await db.createRoleTemplate(req.body)
    res.status(201).json(newRole)
  } catch (error) {
    res.status(500).json({ error: '创建角色模板失败', message: (error as Error).message })
  }
}

export const updateRole = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const success = await db.updateRoleTemplate(id, req.body)
    if (!success) {
      return res.status(404).json({ error: 'Role not found' })
    }
    const role = await db.getRoleTemplateById(id)
    res.json(role)
  } catch (error) {
    res.status(500).json({ error: '更新角色模板失败', message: (error as Error).message })
  }
}

export const deleteRole = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const success = await db.deleteRoleTemplate(id)
    if (!success) {
      return res.status(404).json({ error: 'Role not found' })
    }
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: '删除角色模板失败', message: (error as Error).message })
  }
}

