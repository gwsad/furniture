import { Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { db } from '../models/data.js'

const JWT_SECRET = process.env.JWT_SECRET || 'furniture-erp-secret-key-change-in-production'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

// 生成 JWT Token
function generateToken(userId: string, username: string): string {
  return jwt.sign(
    { userId, username },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  )
}

// 登录
export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ error: '用户名和密码不能为空' })
    }

    // 查询用户
    const user = await db.getUserByUsername(username)
    if (!user) {
      return res.status(401).json({ error: '用户名或密码错误' })
    }

    // 检查用户状态
    if (user.status !== 'active') {
      return res.status(403).json({ error: '账户已被禁用' })
    }

    // 验证密码（明文比较）
    if (user.password !== password) {
      return res.status(401).json({ error: '用户名或密码错误' })
    }

    // 获取角色信息和权限
    let roleName = '普通用户'
    let permissions: string[] = []
    try {
      if (user.roleId) {
        const role = await db.getRoleTemplateById(user.roleId)
        if (role) {
          roleName = role.name
          permissions = role.permissions
        }
      }
    } catch (error) {
      console.warn('获取角色信息失败:', error)
      // 角色获取失败不影响登录
    }

    // admin 用户拥有所有权限
    if (user.username === 'admin') {
      const { PERMISSIONS } = await import('../utils/permissions.js')
      permissions = Object.values(PERMISSIONS)
    }

    // 生成 Token
    const token = generateToken(user.id, user.username)

    // 返回用户信息（不包含密码）
    const userInfo = {
      id: user.id,
      username: user.username,
      name: user.name,
      email: user.email,
      phone: user.phone,
      roleId: user.roleId,
      roleName,
      department: user.department,
      avatar: user.avatar,
      permissions,
    }

    res.json({
      success: true,
      token,
      user: userInfo,
    })
  } catch (error) {
    console.error('登录错误:', error)
    res.status(500).json({ error: '登录失败', message: (error as Error).message })
  }
}

// 登出（客户端删除 token 即可，这里只是记录日志）
export const logout = async (req: Request, res: Response) => {
  try {
    // 实际项目中可以在这里实现 token 黑名单机制
    res.json({ success: true, message: '登出成功' })
  } catch (error) {
    res.status(500).json({ error: '登出失败', message: (error as Error).message })
  }
}

// 获取当前用户信息
export const getUserInfo = async (req: Request, res: Response) => {
  try {
    // 从中间件中获取用户信息（由 authMiddleware 设置）
    const userId = (req as any).userId
    if (!userId) {
      return res.status(401).json({ error: '未授权' })
    }

    const user = await db.getUserById(userId)
    if (!user) {
      return res.status(404).json({ error: '用户不存在' })
    }

    // 获取角色信息和权限
    let roleName = '普通用户'
    let permissions: string[] = []
    try {
      if (user.roleId) {
        const role = await db.getRoleTemplateById(user.roleId)
        if (role) {
          roleName = role.name
          permissions = role.permissions
        }
      }
    } catch (error) {
      console.warn('获取角色信息失败:', error)
      // 角色获取失败不影响登录
    }

    // admin 用户拥有所有权限
    if (user.username === 'admin') {
      const { PERMISSIONS } = await import('../utils/permissions.js')
      permissions = Object.values(PERMISSIONS)
    }

    // 返回用户信息（不包含密码）
    const userInfo = {
      id: user.id,
      username: user.username,
      name: user.name,
      email: user.email,
      phone: user.phone,
      roleId: user.roleId,
      roleName,
      department: user.department,
      avatar: user.avatar,
      permissions,
    }

    res.json(userInfo)
  } catch (error) {
    res.status(500).json({ error: '获取用户信息失败', message: (error as Error).message })
  }
}

