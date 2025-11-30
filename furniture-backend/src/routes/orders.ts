import { Router } from 'express'
import * as ordersController from '../controllers/orders.js'
import { authMiddleware, optionalAuth } from '../middleware/auth.js'
import { requirePermission } from '../middleware/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'

const router = Router()

// 订单查看使用可选认证（允许未登录访问，但会根据权限返回不同数据）
router.use(optionalAuth)

router.get('/', ordersController.getOrders)
router.get('/summary', ordersController.getSummary)
router.get('/:id', ordersController.getOrderById)

// 订单创建、编辑、删除需要认证和相应权限
router.post('/', authMiddleware, requirePermission(PERMISSIONS.ORDERS_CREATE), ordersController.createOrder)
router.put('/:id', authMiddleware, requirePermission(PERMISSIONS.ORDERS_EDIT), ordersController.updateOrder)
router.delete('/:id', authMiddleware, requirePermission(PERMISSIONS.ORDERS_DELETE), ordersController.deleteOrder)

export default router

