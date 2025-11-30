import { Router } from 'express'
import * as dashboardController from '../controllers/dashboard.js'
import { authMiddleware, optionalAuth } from '../middleware/auth.js'

const router = Router()

// 仪表盘接口使用可选认证（允许未登录访问，但会根据权限返回不同数据）
router.use(optionalAuth)

router.get('/metrics', dashboardController.getMetrics)
router.get('/todos', dashboardController.getTodos)
router.get('/recent-orders', dashboardController.getRecentOrders)
router.get('/warehouse-alerts', dashboardController.getWarehouseAlerts)

export default router

