#!/bin/bash

# 数据库初始化脚本
# 使用方法: ./scripts/setup-db.sh

echo "🔧 开始初始化数据库..."

# 检查 MySQL 是否安装
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL 未安装"
    echo "请先安装 MySQL:"
    echo "  Mac: brew install mysql && brew services start mysql"
    echo "  其他系统: 请访问 https://dev.mysql.com/downloads/mysql/"
    exit 1
fi

# 读取数据库配置
read -p "请输入 MySQL root 密码 (如果为空直接回车): " MYSQL_PASSWORD

if [ -z "$MYSQL_PASSWORD" ]; then
    MYSQL_CMD="mysql -u root"
else
    MYSQL_CMD="mysql -u root -p${MYSQL_PASSWORD}"
fi

# 执行初始化脚本
echo "📦 正在创建数据库和表..."
if [ -f "sql/init.sql" ]; then
    $MYSQL_CMD < sql/init.sql
    if [ $? -eq 0 ]; then
        echo "✅ 数据库初始化成功！"
        echo ""
        echo "📝 接下来请："
        echo "1. 在项目根目录创建 .env 文件"
        echo "2. 添加以下配置："
        echo "   DB_HOST=localhost"
        echo "   DB_PORT=3306"
        echo "   DB_USER=root"
        echo "   DB_PASSWORD=${MYSQL_PASSWORD:-你的密码}"
        echo "   DB_NAME=furniture_erp"
        echo ""
        echo "3. 运行 npm run dev 启动服务器"
    else
        echo "❌ 数据库初始化失败，请检查 MySQL 密码和权限"
        exit 1
    fi
else
    echo "❌ 找不到 sql/init.sql 文件"
    exit 1
fi

