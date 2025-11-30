# 数据库配置说明

## 1. 安装 MySQL

如果你还没有安装 MySQL，可以通过以下方式安装：

### Mac (使用 Homebrew)
```bash
brew install mysql
brew services start mysql
```

### 其他方式
- 访问 [MySQL 官网](https://dev.mysql.com/downloads/mysql/) 下载安装包
- 或使用 Docker: `docker run --name mysql -e MYSQL_ROOT_PASSWORD=your_password -p 3306:3306 -d mysql:8.0`

## 2. 创建数据库

使用 MySQL 客户端连接到数据库：

```bash
mysql -u root -p
```

然后执行 SQL 脚本创建数据库和表：

```bash
mysql -u root -p < sql/init.sql
```

或者手动执行：

```sql
CREATE DATABASE IF NOT EXISTS furniture_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE furniture_erp;
-- 然后执行 sql/init.sql 中的其他 SQL 语句
```

## 3. 配置环境变量

在项目根目录创建 `.env` 文件（如果还没有的话），添加以下配置：

```env
# 服务器配置
PORT=3000
CORS_ORIGIN=http://localhost:5173

# MySQL 数据库配置
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=furniture_erp
```

**重要**: 请将 `DB_PASSWORD` 替换为你的 MySQL root 密码。

## 4. 使用 DBeaver 连接数据库

1. 打开 DBeaver
2. 点击 "新建数据库连接"
3. 选择 "MySQL"
4. 填写连接信息：
   - 主机：`localhost`
   - 端口：`3306`
   - 数据库：`furniture_erp`
   - 用户名：`root`
   - 密码：你的 MySQL 密码
5. 点击 "测试连接"，确认连接成功
6. 保存连接

## 5. 启动项目

```bash
npm run dev
```

服务器启动时会自动测试数据库连接。如果连接失败，请检查：
- MySQL 服务是否正在运行
- `.env` 文件中的数据库配置是否正确
- 数据库 `furniture_erp` 是否已创建
- 数据库用户是否有足够的权限

## 6. 数据库表结构

项目包含以下数据表：
- `dashboard_metrics` - 仪表盘指标
- `dashboard_todos` - 待办事项
- `orders` - 订单
- `warehouse_stock` - 仓库库存
- `logistics_routes` - 物流路线
- `logistics_route_points` - 物流路线坐标点
- `purchase_orders` - 采购单
- `finance_bills` - 财务账单
- `finance_summary` - 财务汇总
- `service_tickets` - 售后工单
- `report_presets` - 报表预设
- `role_templates` - 角色模板

所有表结构定义在 `sql/init.sql` 文件中，并包含初始数据。

