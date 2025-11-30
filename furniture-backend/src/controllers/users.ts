import { Request, Response } from 'express'
import { db } from '../models/data.js'

export const getUsers = async (req: Request, res: Response) => {
  try {
    const { keyword, status, department, roleId } = req.query
    let users = await db.getUsers()

    // 关键词搜索
    if (keyword) {
      const keywordLower = (keyword as string).toLowerCase()
      users = users.filter(
        (user) =>
          user.username.toLowerCase().includes(keywordLower) ||
          user.name.toLowerCase().includes(keywordLower) ||
          user.email?.toLowerCase().includes(keywordLower) ||
          user.phone?.toLowerCase().includes(keywordLower)
      )
    }

    // 状态筛选
    if (status && status !== 'all') {
      users = users.filter((user) => user.status === status)
    }

    // 部门筛选
    if (department) {
      users = users.filter((user) => user.department === department)
    }

    // 角色筛选
    if (roleId) {
      users = users.filter((user) => user.roleId === roleId)
    }

    res.json(users)
  } catch (error) {
    res.status(500).json({ error: '获取用户列表失败', message: (error as Error).message })
  }
}

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const user = await db.getUserById(id)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: '获取用户失败', message: (error as Error).message })
  }
}

export const createUser = async (req: Request, res: Response) => {
  try {
    // 检查用户名是否已存在
    const existingUser = await db.getUserByUsername(req.body.username)
    if (existingUser) {
      return res.status(400).json({ error: '用户名已存在' })
    }

    const newUser = await db.createUser({
      ...req.body,
      status: req.body.status || 'active',
    })
    res.status(201).json(newUser)
  } catch (error) {
    res.status(500).json({ error: '创建用户失败', message: (error as Error).message })
  }
}

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const success = await db.updateUser(id, req.body)
    if (!success) {
      return res.status(404).json({ error: 'User not found' })
    }
    const user = await db.getUserById(id)
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: '更新用户失败', message: (error as Error).message })
  }
}

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const success = await db.deleteUser(id)
    if (!success) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: '删除用户失败', message: (error as Error).message })
  }
}

