# 快速启动指南

## 🚀 5 分钟快速开始

### 步骤 1: 安装 MySQL（如果还没有）

**Mac 用户：**
```bash
brew install mysql
brew services start mysql
```

**首次安装后设置 root 密码：**
```bash
mysql_secure_installation
```

**或者直接设置密码：**
```bash
mysql -u root
ALTER USER 'root'@'localhost' IDENTIFIED BY '你的密码';
FLUSH PRIVILEGES;
EXIT;
```

### 步骤 2: 初始化数据库

**方式一：使用脚本（推荐）**
```bash
./scripts/setup-db.sh
```

**方式二：手动执行**
```bash
mysql -u root -p < sql/init.sql
```

### 步骤 3: 配置环境变量

在项目根目录创建 `.env` 文件：

```bash
cat > .env << 'EOF'
PORT=3000
CORS_ORIGIN=http://localhost:5173
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=你的MySQL密码
DB_NAME=furniture_erp
EOF
```

**⚠️ 重要：将 `DB_PASSWORD` 替换为你的实际 MySQL root 密码**

### 步骤 4: 安装依赖并启动

```bash
npm install
npm run dev
```

### 步骤 5: 测试 API

打开浏览器访问：
- http://localhost:3000/health
- http://localhost:3000/api/dashboard/metrics
- http://localhost:3000/api/orders

或者使用 curl：
```bash
curl http://localhost:3000/health
curl http://localhost:3000/api/dashboard/metrics
```

## ✅ 成功标志

如果看到以下输出，说明启动成功：

```
🚀 Server is running on http://localhost:3000
📡 CORS enabled for: http://localhost:5173
✅ 数据库连接成功
```

## ❌ 常见问题

### 问题：数据库连接失败

**检查清单：**
1. ✅ MySQL 服务是否运行？`brew services list | grep mysql`
2. ✅ 数据库是否已创建？`mysql -u root -p -e "SHOW DATABASES;" | grep furniture_erp`
3. ✅ `.env` 文件中的密码是否正确？
4. ✅ 端口 3000 是否被占用？

### 问题：找不到 mysql 命令

**解决方案：**
```bash
# Mac
brew install mysql
brew services start mysql

# 或者添加到 PATH（如果已安装但找不到）
export PATH="/usr/local/mysql/bin:$PATH"
```

### 问题：权限错误

**解决方案：**
```bash
mysql -u root -p
GRANT ALL PRIVILEGES ON furniture_erp.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

## 📚 更多信息

- 详细调试指南：查看 `DEBUG_GUIDE.md`
- 数据库配置：查看 `DATABASE_SETUP.md`
- API 文档：查看 `README.md`
