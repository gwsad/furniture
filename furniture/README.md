# 家具行业 ERP 前端

基于 Vue 3 + Vite + Element Plus 打造的家具行业后台管理系统原型，覆盖仪表盘、订单、库存物流（含百度地图）、采购、财务、客户售后、报表和系统设置等核心业务场景，便于快速验证需求或交付设计稿。

## 功能模块

- 仪表盘：关键 KPI 卡片、待办事项、库存预警
- 订单管理：状态筛选、金额汇总、列表操作
- 库存与物流：仓库安全库存监控、实时物流线路地图
- 采购管理：采购单状态切换与执行金额统计
- 财务结算：应收应付、资金概览、账单状态
- 客户与售后：工单状态仪表、责任人分配
- 报表中心：预设报表模板、导出与定时
- 系统设置：角色权限模板维护

## 环境变量

项目依赖百度地图开放平台，请在根目录创建 `.env.local` （或 `.env`）并配置：

```
VITE_BAIDU_MAP_AK=你的百度地图AK
VITE_API_BASE_URL=http://localhost:3000/api
```

若未配置有效 AK，物流地图组件将无法正常渲染。

`VITE_API_BASE_URL` 为后端 API 地址，默认为 `http://localhost:3000/api`。

## 快速开始

```bash
npm install
npm run dev
```

默认开发地址为 <http://localhost:5173>。

## 主要技术栈

- Vue 3 + TypeScript + Vite
- Pinia 状态管理
- Vue Router 路由
- Element Plus UI 组件库
- vue-baidu-map-3x 地图组件
- dayjs 时间处理

## 目录结构

```
src/
  components/          # 通用组件
  layouts/             # 主布局与导航
  modules/             # 各业务模块页面
  router/              # 路由配置
  services/
    mockData.ts        # 业务示例数据（已废弃，使用 API）
    api.ts             # API 服务封装
  stores/              # Pinia Stores
```

## 后端对接

项目已包含完整的后端 API 服务（位于 `../furniture-backend`），提供所有业务模块的 RESTful API 接口。

### 启动后端服务

```bash
cd ../furniture-backend
npm install
npm run dev
```

后端服务将在 `http://localhost:3000` 启动。

### API 服务

前端已创建 `src/services/api.ts` 文件，封装了所有 API 调用方法。可以在 Store 中直接使用：

```typescript
import { dashboardApi } from '@/services/api'

// 获取仪表盘指标
const metrics = await dashboardApi.getMetrics()
```

详细的后端 API 文档请参考 `../furniture-backend/README.md`。

### 从 Mock 数据迁移到 API

当前 Store 仍使用 `mockData.ts` 中的数据。要切换到真实 API：

1. 在 Store 中导入对应的 API 方法
2. 使用 `ref` 存储从 API 获取的数据
3. 在 `onMounted` 或组件初始化时调用 API 获取数据

示例请参考 `../furniture-backend/QUICKSTART.md`。

## 后续扩展建议

- 将 Store 中的 mockData 替换为真实 API 调用
- 为关键操作（新增、审批）补充表单和校验逻辑
- 根据品牌规范美化主题色、图标与字体
- 扩展多语言、权限控制、审计日志等中台能力
- 添加错误处理和加载状态提示

如需继续深化交互、组件或联调流程，可在对应模块内新增页面/服务。欢迎反馈具体需求。
