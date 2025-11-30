# 权限系统使用指南

## 📋 权限系统概述

系统实现了基于角色的权限控制（RBAC），支持细粒度的权限管理。

## 🔐 角色定义

### 1. 管理员（role-admin）
- **权限范围**：所有权限
- **特点**：可以查看和配置所有功能，包括金额数据
- **适用用户**：系统管理员

### 2. 员工（role-employee）
- **权限范围**：
  - ✅ 仪表盘查看
  - ✅ 订单管理（查看、创建、编辑）
  - ✅ 库存查看
  - ✅ 客户与售后（查看、编辑）
- **限制**：
  - ❌ 不能查看金额相关数据（订单金额、财务数据等）
  - ❌ 不能访问财务结算、采购管理、报表中心、系统设置
- **适用用户**：普通员工

### 3. 其他角色
- **运营管理员（role-ops）**：订单、库存、采购管理
- **财务专员（role-finance）**：财务结算、报表
- **售后客服（role-service）**：客户与售后

## 🛡️ 权限控制机制

### 后端权限控制

1. **路由级权限**：在路由中添加权限中间件
   ```typescript
   router.use(authMiddleware)
   router.use(requirePermission(PERMISSIONS.FINANCE_VIEW))
   ```

2. **数据级权限**：在控制器中根据权限返回不同数据
   - 员工角色：订单金额返回 0
   - 员工角色：仪表盘只显示非金额指标

3. **接口级权限**：
   - 财务相关接口：需要 `finance:view` 权限
   - 采购相关接口：需要 `procurement:view` 权限
   - 系统设置接口：需要 `settings:view` 权限

### 前端权限控制

1. **路由守卫**：根据权限控制路由访问
2. **菜单过滤**：根据权限显示/隐藏菜单项
3. **组件级控制**：根据权限显示/隐藏金额等敏感数据

## 📊 权限列表

| 权限代码 | 权限名称 | 说明 |
|---------|---------|------|
| `dashboard:view` | 查看仪表盘 | 查看仪表盘数据 |
| `orders:view` | 查看订单 | 查看订单列表 |
| `orders:create` | 创建订单 | 创建新订单 |
| `orders:edit` | 编辑订单 | 修改订单信息 |
| `orders:delete` | 删除订单 | 删除订单 |
| `inventory:view` | 查看库存 | 查看库存信息 |
| `inventory:edit` | 编辑库存 | 修改库存信息 |
| `procurement:view` | 查看采购 | 查看采购单 |
| `procurement:create` | 创建采购单 | 创建新采购单 |
| `procurement:edit` | 编辑采购单 | 修改采购单 |
| `finance:view` | 查看财务（含金额） | **重要**：拥有此权限才能查看金额数据 |
| `finance:create` | 创建账单 | 创建财务账单 |
| `finance:edit` | 编辑账单 | 修改财务账单 |
| `customers:view` | 查看客户 | 查看客户信息 |
| `customers:edit` | 编辑客户 | 修改客户信息 |
| `reports:view` | 查看报表 | 查看报表 |
| `reports:generate` | 生成报表 | 生成新报表 |
| `settings:view` | 查看设置 | 查看系统设置 |
| `settings:edit` | 编辑设置 | 修改系统设置 |
| `users:manage` | 用户管理 | 管理用户账户 |

## 🔧 配置权限

### 在系统设置中配置

1. 登录管理员账户
2. 进入「系统设置」→「角色权限模板」
3. 点击「新增角色」或「编辑」现有角色
4. 勾选需要的权限
5. 保存配置

### 通过数据库配置

```sql
-- 更新角色权限
UPDATE role_templates 
SET permissions = '["dashboard:view", "orders:view", "orders:create"]'
WHERE id = 'role-employee';
```

## 🧪 测试账号

### 管理员账号
- 用户名：`admin`
- 密码：`123456`
- 角色：管理员
- 权限：所有权限

### 员工账号
- 用户名：`wangli`
- 密码：`123456`
- 角色：员工
- 权限：订单、库存、客户（无金额数据）

## 📝 使用示例

### 后端：检查权限
```typescript
import { hasPermission } from '../utils/permissions.js'
import { PERMISSIONS } from '../utils/permissions.js'

if (hasPermission(user.roleId, PERMISSIONS.FINANCE_VIEW)) {
  // 显示金额数据
} else {
  // 隐藏金额数据
}
```

### 前端：检查权限
```vue
<script setup>
import { useAuthStore } from '@/stores/auth'
import { PERMISSIONS } from '@/utils/permissions'

const authStore = useAuthStore()
const canViewAmount = computed(() => 
  authStore.isAdmin || authStore.hasPermission(PERMISSIONS.FINANCE_VIEW)
)
</script>

<template>
  <div v-if="canViewAmount">
    ¥ {{ amount.toLocaleString() }}
  </div>
</template>
```

## ⚠️ 注意事项

1. **金额数据保护**：
   - 员工角色无法查看任何金额数据
   - 订单金额、财务数据、采购金额都会被隐藏或返回 0

2. **admin 用户**：
   - `admin` 用户名拥有所有权限，不受角色限制
   - 建议在生产环境中修改 admin 密码

3. **权限缓存**：
   - 用户登录时权限信息会存储在 localStorage
   - 修改角色权限后，用户需要重新登录才能生效

4. **路由保护**：
   - 无权限访问的路由会被重定向到仪表盘
   - 前端菜单会自动过滤无权限的菜单项

## 🔄 更新权限

如果需要更新用户权限：

1. **方式一**：在系统设置中编辑角色权限
2. **方式二**：直接修改数据库中的 `role_templates` 表
3. **方式三**：修改用户的 `role_id` 字段，关联到不同的角色模板

修改后，用户需要重新登录才能生效。

