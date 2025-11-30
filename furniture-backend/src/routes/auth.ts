import { Router } from 'express'
import * as authController from '../controllers/auth.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()

// 登录（不需要认证）
router.post('/login', authController.login)

// 登出（需要认证）
router.post('/logout', authMiddleware, authController.logout)

// 获取当前用户信息（需要认证）
router.get('/user', authMiddleware, authController.getUserInfo)

export default router

