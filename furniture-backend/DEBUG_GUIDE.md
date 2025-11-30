# 本地调试指南

## 前置条件检查

### 1. 检查 Node.js 和 npm

```bash
node -v
npm -v
```

确保 Node.js 版本 >= 16，npm 版本 >= 8。

### 2. 检查 MySQL 是否安装和运行

```bash
# 检查 MySQL 是否安装
mysql --version

# 检查 MySQL 服务是否运行（Mac）
brew services list | grep mysql

# 或者尝试连接
mysql -u root -p
```

如果 MySQL 未安装，可以通过以下方式安装：

```bash
# Mac (使用 Homebrew)
brew install mysql
brew services start mysql

# 设置 root 密码（首次安装时）
mysql_secure_installation
```

## 步骤 1: 安装项目依赖

```bash
cd /Users/guoweisheng/家具/furniture-backend
npm install
```

## 步骤 2: 配置数据库

### 2.1 创建数据库和表

```bash
# 方式一：直接执行 SQL 脚本（推荐）
mysql -u root -p < sql/init.sql

# 方式二：手动执行
mysql -u root -p
# 然后在 MySQL 命令行中执行：
# source sql/init.sql
# 或者复制 sql/init.sql 的内容粘贴执行
```

### 2.2 验证数据库创建成功

```bash
mysql -u root -p -e "USE furniture_erp; SHOW TABLES;"
```

应该能看到所有表名。

## 步骤 3: 配置环境变量

在项目根目录创建 `.env` 文件：

```bash
# 创建 .env 文件
cat > .env << EOF
# 服务器配置
PORT=3000
CORS_ORIGIN=http://localhost:5173

# MySQL 数据库配置
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=你的MySQL密码
DB_NAME=furniture_erp
EOF
```

**重要提示**：
- 将 `DB_PASSWORD` 替换为你的实际 MySQL root 密码
- 如果 MySQL root 没有密码，可以留空：`DB_PASSWORD=`
- `.env` 文件已经在 `.gitignore` 中，不会被提交到 Git

## 步骤 4: 启动开发服务器

```bash
npm run dev
```

如果一切正常，你应该看到：

```
🚀 Server is running on http://localhost:3000
📡 CORS enabled for: http://localhost:5173
✅ 数据库连接成功
```

如果看到 `❌ 数据库连接失败`，请检查：
1. MySQL 服务是否正在运行
2. `.env` 文件中的数据库配置是否正确
3. 数据库 `furniture_erp` 是否已创建

## 步骤 5: 测试 API

### 5.1 使用 curl 测试

```bash
# 健康检查
curl http://localhost:3000/health

# 获取仪表盘指标
curl http://localhost:3000/api/dashboard/metrics

# 获取订单列表
curl http://localhost:3000/api/orders

# 获取仓库信息
curl http://localhost:3000/api/inventory/warehouses
```

### 5.2 使用浏览器测试

打开浏览器访问：
- 健康检查：http://localhost:3000/health
- 仪表盘指标：http://localhost:3000/api/dashboard/metrics
- 订单列表：http://localhost:3000/api/orders

### 5.3 使用 Postman 或类似工具

1. 导入 API 集合（如果有）
2. 设置基础 URL：`http://localhost:3000/api`
3. 测试各个接口

### 5.4 创建测试数据

```bash
# 创建订单
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer": "测试客户",
    "amount": 50000,
    "status": "pending",
    "channel": "线上 B2B",
    "deliveryStatus": "待排产"
  }'

# 创建采购单
curl -X POST http://localhost:3000/api/procurement/orders \
  -H "Content-Type: application/json" \
  -d '{
    "supplier": "测试供应商",
    "amount": 30000,
    "status": "pending",
    "expectedDate": "2024-12-15",
    "buyer": "采购员"
  }'
```

## 步骤 6: 使用 DBeaver 查看数据

1. **打开 DBeaver**
2. **创建新连接**
   - 点击 "新建数据库连接" 图标（或 `Cmd+Shift+N`）
   - 选择 "MySQL"
3. **配置连接信息**
   - 主机：`localhost`
   - 端口：`3306`
   - 数据库：`furniture_erp`
   - 用户名：`root`
   - 密码：你的 MySQL 密码
4. **测试连接**
   - 点击 "测试连接"
   - 如果成功，点击 "完成"
5. **查看数据**
   - 展开 `furniture_erp` 数据库
   - 展开 "表" 节点
   - 右键点击表名 → "查看数据"
   - 可以查看、编辑、添加、删除数据

## 常见问题排查

### 问题 1: 数据库连接失败

**错误信息**：`❌ 数据库连接失败`

**解决方案**：
```bash
# 1. 检查 MySQL 服务是否运行
brew services list | grep mysql

# 2. 如果未运行，启动服务
brew services start mysql

# 3. 测试连接
mysql -u root -p

# 4. 检查数据库是否存在
mysql -u root -p -e "SHOW DATABASES;" | grep furniture_erp

# 5. 检查 .env 文件配置
cat .env
```

### 问题 2: 端口被占用

**错误信息**：`Error: listen EADDRINUSE: address already in use :::3000`

**解决方案**：
```bash
# 查找占用 3000 端口的进程
lsof -ti:3000

# 杀死进程
kill -9 $(lsof -ti:3000)

# 或者修改 .env 文件中的 PORT
```

### 问题 3: 表不存在

**错误信息**：`Table 'furniture_erp.xxx' doesn't exist`

**解决方案**：
```bash
# 重新执行初始化脚本
mysql -u root -p < sql/init.sql
```

### 问题 4: 权限错误

**错误信息**：`Access denied for user 'root'@'localhost'`

**解决方案**：
```bash
# 检查 MySQL 用户权限
mysql -u root -p -e "SELECT user, host FROM mysql.user;"

# 如果需要，创建新用户并授权
mysql -u root -p
CREATE USER 'furniture_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON furniture_erp.* TO 'furniture_user'@'localhost';
FLUSH PRIVILEGES;
```

然后更新 `.env` 文件中的 `DB_USER` 和 `DB_PASSWORD`。

## 调试技巧

### 1. 查看详细日志

修改 `src/index.ts`，添加更详细的日志：

```typescript
// 在错误处理中添加
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err)
  console.error('Stack:', err.stack)  // 添加这行
  res.status(500).json({ error: 'Internal Server Error', message: err.message })
})
```

### 2. 使用 VS Code 调试

创建 `.vscode/launch.json`：

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Server",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev"],
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    }
  ]
}
```

然后按 `F5` 启动调试。

### 3. 查看数据库查询日志

在 `src/utils/db.ts` 中添加查询日志：

```typescript
export async function query(sql: string, params?: any[]) {
  try {
    console.log('SQL:', sql, params)  // 添加这行
    const [results] = await pool.execute(sql, params)
    return results
  } catch (error) {
    console.error('数据库查询错误:', error)
    throw error
  }
}
```

## 下一步

- 连接前端项目进行联调
- 添加更多测试数据
- 实现身份认证
- 添加数据验证

