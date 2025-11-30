import { Router } from 'express'
import * as procurementController from '../controllers/procurement.js'
import { authMiddleware } from '../middleware/auth.js'
import { requirePermission } from '../middleware/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'

const router = Router()

// 所有采购接口都需要认证和采购查看权限
router.use(authMiddleware)
router.use(requirePermission(PERMISSIONS.PROCUREMENT_VIEW))

router.get('/orders', procurementController.getOrders)
router.get('/orders/:id', procurementController.getOrderById)
router.get('/summary', procurementController.getSummary)
router.post('/orders', requirePermission(PERMISSIONS.PROCUREMENT_CREATE), procurementController.createOrder)
router.put('/orders/:id', requirePermission(PERMISSIONS.PROCUREMENT_EDIT), procurementController.updateOrder)

export default router

