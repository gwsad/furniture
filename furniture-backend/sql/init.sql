-- 家具 ERP 系统数据库初始化脚本

-- 创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS furniture_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE furniture_erp;

-- 仪表盘指标表
CREATE TABLE IF NOT EXISTS dashboard_metrics (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  value VARCHAR(50) NOT NULL,
  change_value DECIMAL(5, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 待办事项表
CREATE TABLE IF NOT EXISTS dashboard_todos (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  owner VARCHAR(50) NOT NULL,
  deadline DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 订单表
CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(50) PRIMARY KEY,
  customer VARCHAR(100) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  status ENUM('pending', 'processing', 'completed') NOT NULL DEFAULT 'pending',
  channel VARCHAR(50) NOT NULL,
  delivery_status VARCHAR(50) NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_customer (customer),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 仓库库存表
CREATE TABLE IF NOT EXISTS warehouse_stock (
  id INT AUTO_INCREMENT PRIMARY KEY,
  warehouse VARCHAR(100) NOT NULL,
  manager VARCHAR(50) NOT NULL,
  sku INT NOT NULL,
  safety_rate DECIMAL(5, 2) NOT NULL,
  turnover_days INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_warehouse (warehouse)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 物流路线表
CREATE TABLE IF NOT EXISTS logistics_routes (
  id VARCHAR(50) PRIMARY KEY,
  order_id VARCHAR(50) NOT NULL,
  customer VARCHAR(100) NOT NULL,
  status VARCHAR(50) NOT NULL,
  driver VARCHAR(50) NOT NULL,
  estimated_arrival DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_order_id (order_id),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 物流路线坐标点表
CREATE TABLE IF NOT EXISTS logistics_route_points (
  id INT AUTO_INCREMENT PRIMARY KEY,
  route_id VARCHAR(50) NOT NULL,
  lng DECIMAL(10, 6) NOT NULL,
  lat DECIMAL(10, 6) NOT NULL,
  label VARCHAR(100) NOT NULL,
  sort_order INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (route_id) REFERENCES logistics_routes(id) ON DELETE CASCADE,
  INDEX idx_route_id (route_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 采购单表
CREATE TABLE IF NOT EXISTS purchase_orders (
  id VARCHAR(50) PRIMARY KEY,
  supplier VARCHAR(100) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  status ENUM('pending', 'processing', 'completed') NOT NULL DEFAULT 'pending',
  expected_date DATE NOT NULL,
  buyer VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_supplier (supplier)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 财务账单表
CREATE TABLE IF NOT EXISTS finance_bills (
  id VARCHAR(50) PRIMARY KEY,
  type ENUM('receivable', 'payable') NOT NULL,
  partner VARCHAR(100) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  due_date DATE NOT NULL,
  status ENUM('pending', 'processing', 'completed') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_type (type),
  INDEX idx_status (status),
  INDEX idx_due_date (due_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 财务汇总表
CREATE TABLE IF NOT EXISTS finance_summary (
  id INT AUTO_INCREMENT PRIMARY KEY,
  revenue DECIMAL(15, 2) NOT NULL DEFAULT 0,
  cost DECIMAL(15, 2) NOT NULL DEFAULT 0,
  gross_margin DECIMAL(5, 4) NOT NULL DEFAULT 0,
  cash_balance DECIMAL(15, 2) NOT NULL DEFAULT 0,
  summary_date DATE NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 售后工单表
CREATE TABLE IF NOT EXISTS service_tickets (
  id VARCHAR(50) PRIMARY KEY,
  customer VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL,
  status ENUM('pending', 'processing', 'completed') NOT NULL DEFAULT 'pending',
  assigned_to VARCHAR(50) NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_customer (customer)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 报表预设表
CREATE TABLE IF NOT EXISTS report_presets (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  dimensions JSON NOT NULL,
  measures JSON NOT NULL,
  schedule VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 角色模板表
CREATE TABLE IF NOT EXISTS role_templates (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  permissions JSON NOT NULL,
  remark VARCHAR(200),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(50) PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(20),
  role_id VARCHAR(50),
  department VARCHAR(50),
  status ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  avatar VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_username (username),
  INDEX idx_role_id (role_id),
  INDEX idx_status (status),
  FOREIGN KEY (role_id) REFERENCES role_templates(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 插入初始数据
INSERT INTO dashboard_metrics (id, title, value, change_value) VALUES
('orders-today', '今日订单金额', '¥ 1,286,000', 8.4),
('shipment-pending', '待发货订单', '32 单', -4.6),
('inventory-alert', '库存预警 SKU', '18 个', 3.2),
('receivable', '本月应收回款', '¥ 3,540,000', 5.1)
ON DUPLICATE KEY UPDATE title=VALUES(title), value=VALUES(value), change_value=VALUES(change_value);

INSERT INTO dashboard_todos (id, title, owner, deadline) VALUES
('todo-1', '审批采购单 PO-20241123-08', '采购部', DATE_ADD(CURDATE(), INTERVAL 1 DAY)),
('todo-2', '处理售后工单 AS-1028-03', '客服部', CURDATE()),
('todo-3', '对账供应商 浙江林木', '财务部', DATE_ADD(CURDATE(), INTERVAL 3 DAY))
ON DUPLICATE KEY UPDATE title=VALUES(title), owner=VALUES(owner), deadline=VALUES(deadline);

INSERT INTO orders (id, customer, amount, status, channel, delivery_status, created_at) VALUES
('SO-202411-0012', '杭州木之屋家居', 286000, 'processing', '线上 B2B', '备货中', '2024-11-07 09:15:00'),
('SO-202411-0013', '深圳匠心软装', 152800, 'pending', '大客户', '待排产', '2024-11-07 10:20:00'),
('SO-202411-0014', '成都整屋定制', 438600, 'processing', '线下门店', '运输中', '2024-11-06 16:02:00'),
('SO-202411-0015', '上海家有品味', 198800, 'completed', '经销商', '已签收', '2024-11-05 11:32:00')
ON DUPLICATE KEY UPDATE customer=VALUES(customer), amount=VALUES(amount), status=VALUES(status);

INSERT INTO warehouse_stock (warehouse, manager, sku, safety_rate, turnover_days) VALUES
('华东中心仓', '刘强', 186, 0.92, 18),
('华南配送仓', '周倩', 148, 0.76, 23),
('西南备货仓', '杨森', 96, 0.68, 29)
ON DUPLICATE KEY UPDATE manager=VALUES(manager), sku=VALUES(sku), safety_rate=VALUES(safety_rate), turnover_days=VALUES(turnover_days);

INSERT INTO purchase_orders (id, supplier, amount, status, expected_date, buyer) VALUES
('PO-20241123-08', '浙江林木集团', 368000, 'pending', '2024-11-15', '韩梅'),
('PO-20241123-09', '佛山海棠五金', 168500, 'processing', '2024-11-12', '赵航'),
('PO-20241123-10', '苏州云杉板材', 286800, 'completed', '2024-11-02', '梁欣')
ON DUPLICATE KEY UPDATE supplier=VALUES(supplier), amount=VALUES(amount), status=VALUES(status);

INSERT INTO finance_bills (id, type, partner, amount, due_date, status) VALUES
('AR-202411-018', 'receivable', '杭州木之屋家居', 286000, '2024-11-20', 'pending'),
('AP-202411-006', 'payable', '浙江林木集团', 368000, '2024-11-18', 'processing'),
('AR-202411-014', 'receivable', '上海家有品味', 198800, '2024-11-05', 'completed')
ON DUPLICATE KEY UPDATE type=VALUES(type), partner=VALUES(partner), amount=VALUES(amount);

INSERT INTO finance_summary (revenue, cost, gross_margin, cash_balance, summary_date) VALUES
(5230000, 3860000, 0.261, 1680000, CURDATE())
ON DUPLICATE KEY UPDATE revenue=VALUES(revenue), cost=VALUES(cost), gross_margin=VALUES(gross_margin), cash_balance=VALUES(cash_balance);

INSERT INTO service_tickets (id, customer, type, status, assigned_to, created_at) VALUES
('AS-1028-03', '深圳匠心软装', '安装异常', 'processing', '李娟', '2024-11-06 14:32:00'),
('AS-1027-02', '成都整屋定制', '质量反馈', 'pending', '赵亮', '2024-11-05 09:18:00'),
('AS-1021-01', '上海家有品味', '售后回访', 'completed', '周敏', '2024-10-30 11:42:00')
ON DUPLICATE KEY UPDATE customer=VALUES(customer), type=VALUES(type), status=VALUES(status);

INSERT INTO report_presets (id, title, dimensions, measures, schedule) VALUES
('report-sales-monthly', '月度销售明细', '["订单来源", "区域", "品类"]', '["订单金额", "毛利率"]', '每月1日邮件推送'),
('report-inventory-turnover', '库存周转分析', '["仓库", "SKU"]', '["周转天数", "安全库存比"]', '每周一生成'),
('report-finance-cashflow', '资金流水日报', '["账户", "流水类型"]', '["入账金额", "出账金额"]', '每日 09:00 推送')
ON DUPLICATE KEY UPDATE title=VALUES(title), dimensions=VALUES(dimensions), measures=VALUES(measures);

INSERT INTO role_templates (id, name, permissions, remark) VALUES
('role-admin', '管理员', '["dashboard:view", "orders:view", "orders:create", "orders:edit", "orders:delete", "inventory:view", "inventory:edit", "procurement:view", "procurement:create", "procurement:edit", "finance:view", "finance:create", "finance:edit", "customers:view", "customers:edit", "reports:view", "reports:generate", "settings:view", "settings:edit", "users:manage"]', '拥有所有权限，可以查看和配置所有功能'),
('role-employee', '员工', '["dashboard:view", "orders:view", "orders:create", "orders:edit", "inventory:view", "customers:view", "customers:edit"]', '只能查看订单相关数据，不能查看金额信息'),
('role-ops', '运营管理员', '["dashboard:view", "orders:view", "orders:create", "orders:edit", "orders:delete", "inventory:view", "inventory:edit", "procurement:view", "procurement:create", "procurement:edit", "customers:view", "customers:edit"]', '负责日常订单与库存运营'),
('role-finance', '财务专员', '["dashboard:view", "finance:view", "finance:create", "finance:edit", "reports:view", "reports:generate"]', '处理对账、回款与报表'),
('role-service', '售后客服', '["dashboard:view", "customers:view", "customers:edit"]', '跟进工单，回访客户')
ON DUPLICATE KEY UPDATE name=VALUES(name), permissions=VALUES(permissions), remark=VALUES(remark);

-- 插入初始用户数据（密码为明文存储）
INSERT INTO users (id, username, password, name, email, phone, role_id, department, status, avatar) VALUES
('user-001', 'admin', '123456', '管理员', 'admin@furniture.com', '13800138000', 'role-admin', '管理部', 'active', NULL),
('user-002', 'wangli', '123456', '王丽', 'wangli@furniture.com', '13800138001', 'role-employee', '运营部', 'active', NULL),
('user-003', 'zhangwei', '123456', '张伟', 'zhangwei@furniture.com', '13800138002', 'role-finance', '财务部', 'active', NULL),
('user-004', 'lixia', '123456', '李霞', 'lixia@furniture.com', '13800138003', 'role-service', '客服部', 'active', NULL)
ON DUPLICATE KEY UPDATE username=VALUES(username), name=VALUES(name), email=VALUES(email), role_id=VALUES(role_id);

-- 插入物流路线数据
INSERT INTO logistics_routes (id, order_id, customer, status, driver, estimated_arrival) VALUES
('LG-001', 'SO-202411-0014', '成都整屋定制', '运输中', '冯建国', '2024-11-09 18:00:00'),
('LG-002', 'SO-202411-0012', '杭州木之屋家居', '备货中', '待指派', '2024-11-10 12:00:00')
ON DUPLICATE KEY UPDATE order_id=VALUES(order_id), customer=VALUES(customer), status=VALUES(status);

-- 插入物流路线坐标点
INSERT INTO logistics_route_points (route_id, lng, lat, label, sort_order) VALUES
('LG-001', 121.472644, 31.231706, '上海工厂', 1),
('LG-001', 117.229012, 31.820586, '合肥中转仓', 2),
('LG-001', 104.065735, 30.659462, '成都客户', 3),
('LG-002', 118.796877, 32.060255, '南京工厂', 1),
('LG-002', 120.15507, 30.274085, '杭州客户', 2)
ON DUPLICATE KEY UPDATE lng=VALUES(lng), lat=VALUES(lat), label=VALUES(label);

