import { Request, Response, NextFunction } from 'express'
import { hasPermission } from '../utils/permissions.js'
import { db } from '../models/data.js'

// 权限检查中间件工厂函数
export const requirePermission = (permission: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.userId
      if (!userId) {
        return res.status(401).json({ error: '未授权，请先登录' })
      }

      // 获取用户信息
      const user = await db.getUserById(userId)
      if (!user) {
        return res.status(404).json({ error: '用户不存在' })
      }

      // 检查用户状态
      if (user.status !== 'active') {
        return res.status(403).json({ error: '账户已被禁用' })
      }

      // admin 用户直接通过
      if (user.username === 'admin') {
        return next()
      }

      // 检查权限
      if (!hasPermission(user.roleId, permission)) {
        return res.status(403).json({ error: '权限不足，无法访问此资源' })
      }

      next()
    } catch (error) {
      console.error('权限检查错误:', error)
      res.status(500).json({ error: '权限检查失败', message: (error as Error).message })
    }
  }
}

// 检查是否有任意一个权限
export const requireAnyPermission = (permissions: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.userId
      if (!userId) {
        return res.status(401).json({ error: '未授权，请先登录' })
      }

      const user = await db.getUserById(userId)
      if (!user) {
        return res.status(404).json({ error: '用户不存在' })
      }

      if (user.status !== 'active') {
        return res.status(403).json({ error: '账户已被禁用' })
      }

      // admin 用户直接通过
      if (user.username === 'admin') {
        return next()
      }

      // 检查是否有任意一个权限
      const hasAny = permissions.some(permission => hasPermission(user.roleId, permission))
      if (!hasAny) {
        return res.status(403).json({ error: '权限不足，无法访问此资源' })
      }

      next()
    } catch (error) {
      console.error('权限检查错误:', error)
      res.status(500).json({ error: '权限检查失败', message: (error as Error).message })
    }
  }
}

