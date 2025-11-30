#!/bin/bash

# 测试后端 API 是否正常运行

echo "🔍 测试后端 API 连接..."
echo ""

# 测试健康检查
echo "1. 测试健康检查接口..."
curl -s http://localhost:3000/health | jq .
echo ""

# 测试仪表盘接口
echo "2. 测试仪表盘指标接口..."
curl -s http://localhost:3000/api/dashboard/metrics | jq .
echo ""

# 测试订单接口
echo "3. 测试订单列表接口..."
curl -s http://localhost:3000/api/orders | jq .
echo ""

echo "✅ API 测试完成！"
echo ""
echo "如果看到 JSON 数据，说明后端服务正常运行。"
echo "如果出现连接错误，请确保后端服务已启动："
echo "  cd furniture-backend && npm run dev"

