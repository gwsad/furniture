# 家具行业 ERP 系统

一个完整的家具行业 ERP（企业资源规划）系统，包含前端和后端两部分。

## 📁 项目结构

```
家具/
├── furniture-backend/     # 后端项目（Node.js + Express + TypeScript）
│   ├── src/               # 源代码
│   ├── sql/               # 数据库初始化脚本
│   ├── scripts/            # 工具脚本
│   └── package.json        # 后端依赖配置
│
├── furniture/              # 前端项目（Vue 3 + TypeScript + Element Plus）
│   ├── src/                # 源代码
│   ├── public/             # 静态资源
│   └── package.json        # 前端依赖配置
│
└── README.md              # 本文件
```

## 🚀 快速开始

### 后端启动

```bash
cd furniture-backend
npm install
npm run dev
```

后端服务将在 `http://localhost:3000` 启动。

### 前端启动

```bash
cd furniture
npm install
npm run dev
```

前端应用将在 `http://localhost:5173` 启动。

## 📚 详细文档

### 后端文档

- [快速开始指南](./furniture-backend/QUICKSTART.md)
- [数据库设置](./furniture-backend/DATABASE_SETUP.md)
- [调试指南](./furniture-backend/DEBUG_GUIDE.md)
- [权限系统指南](./furniture-backend/PERMISSIONS_GUIDE.md)
- [API 文档](./furniture-backend/README.md)

### 前端文档

请查看 `furniture/README.md`

## 🔐 默认账号

- **管理员**：`admin` / `123456`
- **员工**：`wangli` / `123456`

## 🛠️ 技术栈

### 后端
- Node.js
- Express
- TypeScript
- MySQL
- JWT 认证

### 前端
- Vue 3
- TypeScript
- Element Plus
- Pinia
- Vue Router
- Axios

## 📝 功能特性

- ✅ 仪表盘数据展示
- ✅ 订单管理
- ✅ 库存与物流管理
- ✅ 采购管理
- ✅ 财务结算
- ✅ 客户与售后管理
- ✅ 报表中心
- ✅ 系统设置
- ✅ 基于角色的权限控制（RBAC）
- ✅ 用户管理

## 📄 许可证

MIT
