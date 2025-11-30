import { Router } from 'express'
import * as reportsController from '../controllers/reports.js'
import { authMiddleware } from '../middleware/auth.js'
import { requirePermission } from '../middleware/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'

const router = Router()

// 所有报表接口都需要认证和报表查看权限
router.use(authMiddleware)
router.use(requirePermission(PERMISSIONS.REPORTS_VIEW))

router.get('/presets', reportsController.getPresets)
router.post('/generate', requirePermission(PERMISSIONS.REPORTS_GENERATE), reportsController.generateReport)
router.get('/:id', reportsController.getReportById)

export default router

