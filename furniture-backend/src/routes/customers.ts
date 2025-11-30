import { Router } from 'express'
import * as customersController from '../controllers/customers.js'
import { authMiddleware, optionalAuth } from '../middleware/auth.js'
import { requirePermission } from '../middleware/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'

const router = Router()

// 客户查看使用可选认证
router.use(optionalAuth)

router.get('/tickets', customersController.getTickets)
router.get('/tickets/status-distribution', customersController.getStatusDistribution)
router.get('/tickets/:id', customersController.getTicketById)

// 客户编辑需要认证和权限
router.post('/tickets', authMiddleware, requirePermission(PERMISSIONS.CUSTOMERS_EDIT), customersController.createTicket)
router.put('/tickets/:id', authMiddleware, requirePermission(PERMISSIONS.CUSTOMERS_EDIT), customersController.updateTicket)

export default router

