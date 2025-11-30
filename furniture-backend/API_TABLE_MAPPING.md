# API 接口与数据库表映射关系

本文档说明每个 API 接口对应的数据库表，方便在 DBeaver 中查看对应的数据。

## 📋 快速查找方法

### 方法 1: 通过代码追踪
1. 找到 API 路径（如 `/api/dashboard/metrics`）
2. 查看对应的控制器（`src/controllers/dashboard.ts`）
3. 找到调用的数据库方法（如 `db.getDashboardMetrics()`）
4. 在 `src/models/data.ts` 中找到对应的 SQL 查询
5. 查看 SQL 中的表名（如 `FROM dashboard_metrics`）

### 方法 2: 使用本文档直接查找
直接查看下面的映射表，找到对应的数据库表。

---

## 🗺️ 完整映射表

### 仪表盘 (Dashboard)

| API 接口 | 控制器方法 | 数据库方法 | 数据库表 |
|---------|-----------|-----------|---------|
| `GET /api/dashboard/metrics` | `getMetrics()` | `getDashboardMetrics()` | `dashboard_metrics` |
| `GET /api/dashboard/todos` | `getTodos()` | `getDashboardTodos()` | `dashboard_todos` |
| `GET /api/dashboard/recent-orders` | `getRecentOrders()` | `getOrders()` | `orders` |
| `GET /api/dashboard/warehouse-alerts` | `getWarehouseAlerts()` | `getWarehouseStock()` | `warehouse_stock` |

### 订单管理 (Orders)

| API 接口 | 控制器方法 | 数据库方法 | 数据库表 |
|---------|-----------|-----------|---------|
| `GET /api/orders` | `getOrders()` | `getOrders()` | `orders` |
| `GET /api/orders/summary` | `getSummary()` | `getOrders()` | `orders` |
| `GET /api/orders/:id` | `getOrderById()` | `getOrderById()` | `orders` |
| `POST /api/orders` | `createOrder()` | `createOrder()` | `orders` |
| `PUT /api/orders/:id` | `updateOrder()` | `updateOrder()` | `orders` |
| `DELETE /api/orders/:id` | `deleteOrder()` | `deleteOrder()` | `orders` |

### 库存与物流 (Inventory)

| API 接口 | 控制器方法 | 数据库方法 | 数据库表 |
|---------|-----------|-----------|---------|
| `GET /api/inventory/warehouses` | `getWarehouses()` | `getWarehouseStock()` | `warehouse_stock` |
| `GET /api/inventory/routes` | `getRoutes()` | `getLogisticsRoutes()` | `logistics_routes` + `logistics_route_points` |
| `GET /api/inventory/routes/:id` | `getRouteById()` | `getLogisticsRouteById()` | `logistics_routes` + `logistics_route_points` |
| `PUT /api/inventory/routes/:id` | `updateRoute()` | `updateLogisticsRoute()` | `logistics_routes` |

### 采购管理 (Procurement)

| API 接口 | 控制器方法 | 数据库方法 | 数据库表 |
|---------|-----------|-----------|---------|
| `GET /api/procurement/orders` | `getOrders()` | `getPurchaseOrders()` | `purchase_orders` |
| `GET /api/procurement/orders/:id` | `getOrderById()` | `getPurchaseOrderById()` | `purchase_orders` |
| `GET /api/procurement/summary` | `getSummary()` | `getPurchaseOrders()` | `purchase_orders` |
| `POST /api/procurement/orders` | `createOrder()` | `createPurchaseOrder()` | `purchase_orders` |
| `PUT /api/procurement/orders/:id` | `updateOrder()` | `updatePurchaseOrder()` | `purchase_orders` |

### 财务结算 (Finance)

| API 接口 | 控制器方法 | 数据库方法 | 数据库表 |
|---------|-----------|-----------|---------|
| `GET /api/finance/bills` | `getBills()` | `getFinanceBills()` | `finance_bills` |
| `GET /api/finance/summary` | `getSummary()` | `getFinanceBills()` + `getFinanceSummary()` | `finance_bills` + `finance_summary` |
| `POST /api/finance/bills` | `createBill()` | `createFinanceBill()` | `finance_bills` |
| `PUT /api/finance/bills/:id` | `updateBill()` | `updateFinanceBill()` | `finance_bills` |

### 客户与售后 (Customers)

| API 接口 | 控制器方法 | 数据库方法 | 数据库表 |
|---------|-----------|-----------|---------|
| `GET /api/customers/tickets` | `getTickets()` | `getServiceTickets()` | `service_tickets` |
| `GET /api/customers/tickets/:id` | `getTicketById()` | `getServiceTicketById()` | `service_tickets` |
| `GET /api/customers/tickets/status-distribution` | `getStatusDistribution()` | `getServiceTickets()` | `service_tickets` |
| `POST /api/customers/tickets` | `createTicket()` | `createServiceTicket()` | `service_tickets` |
| `PUT /api/customers/tickets/:id` | `updateTicket()` | `updateServiceTicket()` | `service_tickets` |

### 报表中心 (Reports)

| API 接口 | 控制器方法 | 数据库方法 | 数据库表 |
|---------|-----------|-----------|---------|
| `GET /api/reports/presets` | `getPresets()` | `getReportPresets()` | `report_presets` |
| `POST /api/reports/generate` | `generateReport()` | `getReportPresetById()` | `report_presets` |
| `GET /api/reports/:id` | `getReportById()` | - | 模拟数据（未实现） |

### 系统设置 (Settings)

| API 接口 | 控制器方法 | 数据库方法 | 数据库表 |
|---------|-----------|-----------|---------|
| `GET /api/settings/roles` | `getRoles()` | `getRoleTemplates()` | `role_templates` |
| `POST /api/settings/roles` | `createRole()` | `createRoleTemplate()` | `role_templates` |
| `PUT /api/settings/roles/:id` | `updateRole()` | `updateRoleTemplate()` | `role_templates` |
| `DELETE /api/settings/roles/:id` | `deleteRole()` | `deleteRoleTemplate()` | `role_templates` |

### 用户管理 (Users)

| API 接口 | 控制器方法 | 数据库方法 | 数据库表 |
|---------|-----------|-----------|---------|
| `GET /api/users` | `getUsers()` | `getUsers()` | `users` |
| `GET /api/users/:id` | `getUserById()` | `getUserById()` | `users` |
| `POST /api/users` | `createUser()` | `createUser()` | `users` |
| `PUT /api/users/:id` | `updateUser()` | `updateUser()` | `users` |
| `DELETE /api/users/:id` | `deleteUser()` | `deleteUser()` | `users` |

---

## 🔍 在 DBeaver 中查看数据

### 示例 1: 查看订单数据

1. **打开 DBeaver**
2. **展开连接** → `furniture_erp` → `Tables`
3. **找到 `orders` 表**
4. **右键点击** → `查看数据` 或 `Edit Data`
5. 可以看到所有订单数据，与 `GET /api/orders` 返回的数据一致

### 示例 2: 查看仪表盘指标

1. 在 DBeaver 中找到 `dashboard_metrics` 表
2. 查看数据，这就是 `GET /api/dashboard/metrics` 返回的数据

### 示例 3: 查看物流路线（关联表）

物流路线数据来自两张表：
- `logistics_routes` - 路线基本信息
- `logistics_route_points` - 路线的坐标点

在 DBeaver 中：
1. 查看 `logistics_routes` 表的主数据
2. 查看 `logistics_route_points` 表的坐标点数据
3. 通过 `route_id` 字段关联

---

## 📝 SQL 查询示例

如果你想直接在 DBeaver 中执行 SQL 查询，可以参考以下示例：

### 查看所有订单
```sql
SELECT * FROM orders ORDER BY created_at DESC;
```

### 查看待处理的订单
```sql
SELECT * FROM orders WHERE status = 'pending';
```

### 查看财务汇总
```sql
SELECT * FROM finance_summary WHERE summary_date = CURDATE();
```

### 查看物流路线及其坐标点
```sql
SELECT 
    r.id,
    r.order_id,
    r.customer,
    r.status,
    r.driver,
    r.estimated_arrival,
    p.lng,
    p.lat,
    p.label,
    p.sort_order
FROM logistics_routes r
LEFT JOIN logistics_route_points p ON r.id = p.route_id
ORDER BY r.id, p.sort_order;
```

---

## 🛠️ 代码位置参考

### 控制器位置
- `src/controllers/dashboard.ts` - 仪表盘控制器
- `src/controllers/orders.ts` - 订单控制器
- `src/controllers/inventory.ts` - 库存控制器
- `src/controllers/procurement.ts` - 采购控制器
- `src/controllers/finance.ts` - 财务控制器
- `src/controllers/customers.ts` - 客户控制器
- `src/controllers/reports.ts` - 报表控制器
- `src/controllers/settings.ts` - 设置控制器

### 数据库方法位置
- `src/models/data.ts` - 所有数据库操作方法

### 路由位置
- `src/routes/*.ts` - 所有路由定义

---

## 💡 调试技巧

### 1. 追踪数据流
```
API 请求 → 路由 (routes/*.ts) 
        → 控制器 (controllers/*.ts) 
        → 数据库方法 (models/data.ts) 
        → SQL 查询 
        → 数据库表
```

### 2. 在代码中添加日志
在 `src/models/data.ts` 的查询方法中添加：
```typescript
async getOrders(): Promise<Order[]> {
  console.log('查询表: orders')  // 添加这行
  const results = await query('SELECT ... FROM orders ...')
  return results
}
```

### 3. 在 DBeaver 中验证
1. 调用 API 获取数据
2. 在 DBeaver 中查询对应的表
3. 对比数据是否一致

---

## 📊 数据库表结构总览

| 表名 | 说明 | 主要字段 |
|-----|------|---------|
| `dashboard_metrics` | 仪表盘指标 | id, title, value, change_value |
| `dashboard_todos` | 待办事项 | id, title, owner, deadline |
| `orders` | 订单 | id, customer, amount, status, channel, delivery_status |
| `warehouse_stock` | 仓库库存 | warehouse, manager, sku, safety_rate, turnover_days |
| `logistics_routes` | 物流路线 | id, order_id, customer, status, driver |
| `logistics_route_points` | 路线坐标点 | route_id, lng, lat, label, sort_order |
| `purchase_orders` | 采购单 | id, supplier, amount, status, expected_date, buyer |
| `finance_bills` | 财务账单 | id, type, partner, amount, due_date, status |
| `finance_summary` | 财务汇总 | revenue, cost, gross_margin, cash_balance |
| `service_tickets` | 售后工单 | id, customer, type, status, assigned_to |
| `report_presets` | 报表预设 | id, title, dimensions, measures, schedule |
| `role_templates` | 角色模板 | id, name, permissions, remark |
| `users` | 用户 | id, username, password, name, email, phone, role_id, department, status, avatar |

