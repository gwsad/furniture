import { Router } from 'express'
import * as usersController from '../controllers/users.js'
import { authMiddleware } from '../middleware/auth.js'
import { requirePermission } from '../middleware/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'

const router = Router()

// 所有用户管理接口都需要认证和用户管理权限
router.use(authMiddleware)
router.use(requirePermission(PERMISSIONS.USERS_MANAGE))

router.get('/', usersController.getUsers)
router.get('/:id', usersController.getUserById)
router.post('/', usersController.createUser)
router.put('/:id', usersController.updateUser)
router.delete('/:id', usersController.deleteUser)

export default router

