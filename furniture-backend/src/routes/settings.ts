import { Router } from 'express'
import * as settingsController from '../controllers/settings.js'
import { authMiddleware } from '../middleware/auth.js'
import { requirePermission } from '../middleware/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'

const router = Router()

// 所有设置接口都需要认证和设置查看权限
router.use(authMiddleware)
router.use(requirePermission(PERMISSIONS.SETTINGS_VIEW))

router.get('/roles', settingsController.getRoles)
router.post('/roles', requirePermission(PERMISSIONS.SETTINGS_EDIT), settingsController.createRole)
router.put('/roles/:id', requirePermission(PERMISSIONS.SETTINGS_EDIT), settingsController.updateRole)
router.delete('/roles/:id', requirePermission(PERMISSIONS.SETTINGS_EDIT), settingsController.deleteRole)

export default router

