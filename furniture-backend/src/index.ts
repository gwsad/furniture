import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { testConnection } from './utils/db.js'
import dashboardRoutes from './routes/dashboard.js'
import ordersRoutes from './routes/orders.js'
import inventoryRoutes from './routes/inventory.js'
import procurementRoutes from './routes/procurement.js'
import financeRoutes from './routes/finance.js'
import customersRoutes from './routes/customers.js'
import reportsRoutes from './routes/reports.js'
import settingsRoutes from './routes/settings.js'
import usersRoutes from './routes/users.js'
import authRoutes from './routes/auth.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173'

// 中间件
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Furniture ERP API is running' })
})

// API 路由
app.use('/api/auth', authRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/orders', ordersRoutes)
app.use('/api/inventory', inventoryRoutes)
app.use('/api/procurement', procurementRoutes)
app.use('/api/finance', financeRoutes)
app.use('/api/customers', customersRoutes)
app.use('/api/reports', reportsRoutes)
app.use('/api/settings', settingsRoutes)
app.use('/api/users', usersRoutes)

// 404 处理
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' })
})

// 错误处理
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err)
  res.status(500).json({ error: 'Internal Server Error', message: err.message })
})

// 启动服务器
app.listen(PORT, async () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`)
  console.log(`📡 CORS enabled for: ${CORS_ORIGIN}`)
  
  // 测试数据库连接
  await testConnection()
})

