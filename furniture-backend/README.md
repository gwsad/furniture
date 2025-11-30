# 家具行业 ERP 后端 API

基于 Node.js + Express + TypeScript 构建的家具行业 ERP 系统后端服务，提供完整的 RESTful API 接口。

## 功能模块

- **仪表盘**：指标数据、待办事项、最近订单、库存预警
- **订单管理**：订单列表、查询、创建、更新、删除、汇总统计
- **库存与物流**：仓库管理、物流路线、地图点位
- **采购管理**：采购单管理、状态跟踪、金额统计
- **财务结算**：应收应付账单、财务汇总、现金流
- **客户与售后**：工单管理、状态分布统计
- **报表中心**：报表预设、报表生成
- **系统设置**：角色权限模板管理

## 技术栈

- **Node.js** - 运行环境
- **Express** - Web 框架
- **TypeScript** - 类型安全
- **CORS** - 跨域支持

## 快速开始

> ⚡ **快速启动**：查看 [QUICKSTART.md](./QUICKSTART.md) 获取 5 分钟快速启动指南

### 1. 安装 MySQL（如果还没有）

```bash
# Mac
brew install mysql
brew services start mysql
```

### 2. 初始化数据库

```bash
mysql -u root -p < sql/init.sql
```

### 3. 配置环境变量

创建 `.env` 文件：

```env
PORT=3000
CORS_ORIGIN=http://localhost:5173
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=你的MySQL密码
DB_NAME=furniture_erp
```

### 4. 安装依赖

```bash
npm install
```

### 5. 启动开发服务器

```bash
npm run dev
```

服务器将在 `http://localhost:3000` 启动，并自动测试数据库连接。

### 4. 构建生产版本

```bash
npm run build
npm start
```

## API 接口文档

### 基础路径

所有 API 接口的基础路径为：`http://localhost:3000/api`

### 健康检查

```
GET /health
```

### 认证 (Auth)

- `POST /api/auth/login` - 用户登录
- `POST /api/auth/logout` - 用户登出（需要认证）
- `GET /api/auth/user` - 获取当前用户信息（需要认证）

**登录请求示例：**
```json
{
  "username": "admin",
  "password": "123456"
}
```

**登录响应示例：**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-001",
    "username": "admin",
    "name": "管理员",
    "email": "admin@furniture.com",
    "phone": "13800138000",
    "roleId": "role-ops",
    "roleName": "运营管理员",
    "department": "运营部"
  }
}
```

**使用 Token：**
在请求头中添加 `Authorization: Bearer {token}` 来访问需要认证的接口。

### 仪表盘 (Dashboard)

- `GET /api/dashboard/metrics` - 获取指标数据
- `GET /api/dashboard/todos` - 获取待办事项
- `GET /api/dashboard/recent-orders?limit=3` - 获取最近订单
- `GET /api/dashboard/warehouse-alerts` - 获取库存预警

### 订单管理 (Orders)

- `GET /api/orders?keyword=&status=` - 获取订单列表（支持关键词和状态筛选）
- `GET /api/orders/summary?keyword=&status=` - 获取订单汇总统计
- `GET /api/orders/:id` - 获取订单详情
- `POST /api/orders` - 创建订单
- `PUT /api/orders/:id` - 更新订单
- `DELETE /api/orders/:id` - 删除订单

**创建订单示例：**
```json
{
  "customer": "客户名称",
  "amount": 100000,
  "status": "pending",
  "channel": "线上 B2B",
  "deliveryStatus": "待排产"
}
```

### 库存与物流 (Inventory)

- `GET /api/inventory/warehouses` - 获取仓库列表
- `GET /api/inventory/routes` - 获取物流路线列表
- `GET /api/inventory/routes/:id` - 获取路线详情
- `PUT /api/inventory/routes/:id` - 更新路线信息

### 采购管理 (Procurement)

- `GET /api/procurement/orders?status=` - 获取采购单列表
- `GET /api/procurement/orders/:id` - 获取采购单详情
- `GET /api/procurement/summary` - 获取采购汇总（待执行金额）
- `POST /api/procurement/orders` - 创建采购单
- `PUT /api/procurement/orders/:id` - 更新采购单

### 财务结算 (Finance)

- `GET /api/finance/bills` - 获取账单列表
- `GET /api/finance/summary` - 获取财务汇总（包含应收应付总额、现金流）
- `POST /api/finance/bills` - 创建账单
- `PUT /api/finance/bills/:id` - 更新账单

### 客户与售后 (Customers)

- `GET /api/customers/tickets` - 获取工单列表
- `GET /api/customers/tickets/status-distribution` - 获取工单状态分布
- `GET /api/customers/tickets/:id` - 获取工单详情
- `POST /api/customers/tickets` - 创建工单
- `PUT /api/customers/tickets/:id` - 更新工单

### 报表中心 (Reports)

- `GET /api/reports/presets` - 获取报表预设列表
- `POST /api/reports/generate` - 生成报表
- `GET /api/reports/:id` - 获取报表详情

### 系统设置 (Settings)

- `GET /api/settings/roles` - 获取角色列表
- `POST /api/settings/roles` - 创建角色
- `PUT /api/settings/roles/:id` - 更新角色
- `DELETE /api/settings/roles/:id` - 删除角色

### 用户管理 (Users)

- `GET /api/users?keyword=&status=&department=&roleId=` - 获取用户列表（支持关键词、状态、部门、角色筛选）
- `GET /api/users/:id` - 获取用户详情
- `POST /api/users` - 创建用户
- `PUT /api/users/:id` - 更新用户
- `DELETE /api/users/:id` - 删除用户

**创建用户示例：**
```json
{
  "username": "newuser",
  "password": "123456",
  "name": "新用户",
  "email": "newuser@furniture.com",
  "phone": "13800138004",
  "roleId": "role-ops",
  "department": "运营部",
  "status": "active"
}
```

## 前后端对接

### 前端配置

在前端项目中，需要配置 API 基础地址。可以在 `src/services` 目录下创建 `api.ts` 文件：

```typescript
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 10000,
})

export default api
```

### 修改前端 Store

将前端 Store 中的 mockData 替换为 API 调用，例如在 `src/stores/orders.ts` 中：

```typescript
import api from '@/services/api'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref([])
  
  const fetchOrders = async (keyword?: string, status?: string) => {
    const { data } = await api.get('/orders', { params: { keyword, status } })
    orders.value = data
  }
  
  return {
    orders,
    fetchOrders,
  }
})
```

## 项目结构

```
furniture-backend/
├── src/
│   ├── controllers/      # 控制器（业务逻辑）
│   ├── models/          # 数据模型
│   ├── routes/          # 路由定义
│   └── index.ts         # 入口文件
├── package.json
├── tsconfig.json
└── README.md
```

## 开发说明

- ✅ 已接入 MySQL 数据库，数据持久化存储
- 所有接口都支持 CORS，允许跨域请求
- 接口返回 JSON 格式数据
- 错误响应格式：`{ error: string, message?: string }`

## 调试指南

- **快速启动**：查看 [QUICKSTART.md](./QUICKSTART.md)
- **详细调试**：查看 [DEBUG_GUIDE.md](./DEBUG_GUIDE.md)
- **数据库配置**：查看 [DATABASE_SETUP.md](./DATABASE_SETUP.md)

## 后续扩展建议

- 接入真实数据库（MySQL/PostgreSQL/MongoDB）
- 添加身份认证和权限控制（JWT）
- 实现数据持久化
- 添加接口参数验证（使用 joi 或 zod）
- 添加日志记录
- 添加单元测试和集成测试
- 使用 Docker 容器化部署

