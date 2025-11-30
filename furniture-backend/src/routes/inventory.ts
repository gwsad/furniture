import { Router } from 'express'
import * as inventoryController from '../controllers/inventory.js'
import { authMiddleware, optionalAuth } from '../middleware/auth.js'
import { requirePermission } from '../middleware/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'

const router = Router()

// 库存查看使用可选认证
router.use(optionalAuth)

router.get('/warehouses', inventoryController.getWarehouses)
router.get('/routes', inventoryController.getRoutes)
router.get('/routes/:id', inventoryController.getRouteById)

// 库存编辑需要认证和权限
router.put('/routes/:id', authMiddleware, requirePermission(PERMISSIONS.INVENTORY_EDIT), inventoryController.updateRoute)

export default router

