import { Router } from 'express'
import * as financeController from '../controllers/finance.js'
import { authMiddleware } from '../middleware/auth.js'
import { requirePermission } from '../middleware/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'

const router = Router()

// 所有财务接口都需要认证和财务查看权限
router.use(authMiddleware)
router.use(requirePermission(PERMISSIONS.FINANCE_VIEW))

router.get('/bills', financeController.getBills)
router.get('/summary', financeController.getSummary)
router.post('/bills', requirePermission(PERMISSIONS.FINANCE_CREATE), financeController.createBill)
router.put('/bills/:id', requirePermission(PERMISSIONS.FINANCE_EDIT), financeController.updateBill)

export default router

