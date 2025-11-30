import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'furniture-erp-secret-key-change-in-production'

// 扩展 Request 类型
declare global {
  namespace Express {
    interface Request {
      userId?: string
      username?: string
    }
  }
}

// JWT 认证中间件
export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    // 从请求头获取 token
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: '未授权，请先登录' })
    }

    const token = authHeader.substring(7) // 移除 'Bearer ' 前缀

    // 验证 token
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; username: string }

    // 将用户信息添加到请求对象
    req.userId = decoded.userId
    req.username = decoded.username

    next()
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ error: 'Token 无效或已过期' })
    }
    return res.status(500).json({ error: '认证失败', message: (error as Error).message })
  }
}

// 可选认证中间件（不强制要求登录）
export const optionalAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7)
      const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; username: string }
      req.userId = decoded.userId
      req.username = decoded.username
    }
    next()
  } catch (error) {
    // 可选认证失败不影响请求继续
    next()
  }
}

