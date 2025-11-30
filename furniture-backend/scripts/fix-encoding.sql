-- 修复数据库字符编码问题
-- 使用方法: mysql -u root -p < scripts/fix-encoding.sql

USE furniture_erp;

-- 修复 dashboard_metrics 表
UPDATE dashboard_metrics SET title = '库存预警 SKU' WHERE id = 'inventory-alert';
UPDATE dashboard_metrics SET title = '今日订单金额' WHERE id = 'orders-today';
UPDATE dashboard_metrics SET title = '本月应收回款' WHERE id = 'receivable';
UPDATE dashboard_metrics SET title = '待发货订单' WHERE id = 'shipment-pending';

UPDATE dashboard_metrics SET value = '18 个' WHERE id = 'inventory-alert';
UPDATE dashboard_metrics SET value = '¥ 1,286,000' WHERE id = 'orders-today';
UPDATE dashboard_metrics SET value = '¥ 3,540,000' WHERE id = 'receivable';
UPDATE dashboard_metrics SET value = '32 单' WHERE id = 'shipment-pending';

-- 修复 dashboard_todos 表
UPDATE dashboard_todos SET title = '审批采购单 PO-20241123-08' WHERE id = 'todo-1';
UPDATE dashboard_todos SET title = '处理售后工单 AS-1028-03' WHERE id = 'todo-2';
UPDATE dashboard_todos SET title = '对账供应商 浙江林木' WHERE id = 'todo-3';

UPDATE dashboard_todos SET owner = '采购部' WHERE id = 'todo-1';
UPDATE dashboard_todos SET owner = '客服部' WHERE id = 'todo-2';
UPDATE dashboard_todos SET owner = '财务部' WHERE id = 'todo-3';

-- 修复 orders 表
UPDATE orders SET customer = '杭州木之屋家居' WHERE id = 'SO-202411-0012';
UPDATE orders SET customer = '深圳匠心软装' WHERE id = 'SO-202411-0013';
UPDATE orders SET customer = '成都整屋定制' WHERE id = 'SO-202411-0014';
UPDATE orders SET customer = '上海家有品味' WHERE id = 'SO-202411-0015';

UPDATE orders SET channel = '线上 B2B' WHERE id = 'SO-202411-0012';
UPDATE orders SET channel = '大客户' WHERE id = 'SO-202411-0013';
UPDATE orders SET channel = '线下门店' WHERE id = 'SO-202411-0014';
UPDATE orders SET channel = '经销商' WHERE id = 'SO-202411-0015';

UPDATE orders SET delivery_status = '备货中' WHERE id = 'SO-202411-0012';
UPDATE orders SET delivery_status = '待排产' WHERE id = 'SO-202411-0013';
UPDATE orders SET delivery_status = '运输中' WHERE id = 'SO-202411-0014';
UPDATE orders SET delivery_status = '已签收' WHERE id = 'SO-202411-0015';

-- 修复 warehouse_stock 表
UPDATE warehouse_stock SET warehouse = '华东中心仓', manager = '刘强' WHERE id = 1;
UPDATE warehouse_stock SET warehouse = '华南配送仓', manager = '周倩' WHERE id = 2;
UPDATE warehouse_stock SET warehouse = '西南备货仓', manager = '杨森' WHERE id = 3;

-- 修复 purchase_orders 表
UPDATE purchase_orders SET supplier = '浙江林木集团' WHERE id = 'PO-20241123-08';
UPDATE purchase_orders SET supplier = '佛山海棠五金' WHERE id = 'PO-20241123-09';
UPDATE purchase_orders SET supplier = '苏州云杉板材' WHERE id = 'PO-20241123-10';

UPDATE purchase_orders SET buyer = '韩梅' WHERE id = 'PO-20241123-08';
UPDATE purchase_orders SET buyer = '赵航' WHERE id = 'PO-20241123-09';
UPDATE purchase_orders SET buyer = '梁欣' WHERE id = 'PO-20241123-10';

-- 修复 finance_bills 表
UPDATE finance_bills SET partner = '杭州木之屋家居' WHERE id = 'AR-202411-018';
UPDATE finance_bills SET partner = '浙江林木集团' WHERE id = 'AP-202411-006';
UPDATE finance_bills SET partner = '上海家有品味' WHERE id = 'AR-202411-014';

-- 修复 service_tickets 表
UPDATE service_tickets SET customer = '深圳匠心软装' WHERE id = 'AS-1028-03';
UPDATE service_tickets SET customer = '成都整屋定制' WHERE id = 'AS-1027-02';
UPDATE service_tickets SET customer = '上海家有品味' WHERE id = 'AS-1021-01';

UPDATE service_tickets SET type = '安装异常' WHERE id = 'AS-1028-03';
UPDATE service_tickets SET type = '质量反馈' WHERE id = 'AS-1027-02';
UPDATE service_tickets SET type = '售后回访' WHERE id = 'AS-1021-01';

UPDATE service_tickets SET assigned_to = '李娟' WHERE id = 'AS-1028-03';
UPDATE service_tickets SET assigned_to = '赵亮' WHERE id = 'AS-1027-02';
UPDATE service_tickets SET assigned_to = '周敏' WHERE id = 'AS-1021-01';

-- 修复 logistics_routes 表
UPDATE logistics_routes SET customer = '成都整屋定制' WHERE id = 'LG-001';
UPDATE logistics_routes SET customer = '杭州木之屋家居' WHERE id = 'LG-002';

UPDATE logistics_routes SET status = '运输中' WHERE id = 'LG-001';
UPDATE logistics_routes SET status = '备货中' WHERE id = 'LG-002';

UPDATE logistics_routes SET driver = '冯建国' WHERE id = 'LG-001';
UPDATE logistics_routes SET driver = '待指派' WHERE id = 'LG-002';

-- 修复 logistics_route_points 表
UPDATE logistics_route_points SET label = '上海工厂' WHERE route_id = 'LG-001' AND sort_order = 1;
UPDATE logistics_route_points SET label = '合肥中转仓' WHERE route_id = 'LG-001' AND sort_order = 2;
UPDATE logistics_route_points SET label = '成都客户' WHERE route_id = 'LG-001' AND sort_order = 3;
UPDATE logistics_route_points SET label = '南京工厂' WHERE route_id = 'LG-002' AND sort_order = 1;
UPDATE logistics_route_points SET label = '杭州客户' WHERE route_id = 'LG-002' AND sort_order = 2;

-- 修复 report_presets 表
UPDATE report_presets SET title = '月度销售明细' WHERE id = 'report-sales-monthly';
UPDATE report_presets SET title = '库存周转分析' WHERE id = 'report-inventory-turnover';
UPDATE report_presets SET title = '资金流水日报' WHERE id = 'report-finance-cashflow';

UPDATE report_presets SET schedule = '每月1日邮件推送' WHERE id = 'report-sales-monthly';
UPDATE report_presets SET schedule = '每周一生成' WHERE id = 'report-inventory-turnover';
UPDATE report_presets SET schedule = '每日 09:00 推送' WHERE id = 'report-finance-cashflow';

-- 修复 role_templates 表
UPDATE role_templates SET name = '运营管理员' WHERE id = 'role-ops';
UPDATE role_templates SET name = '财务专员' WHERE id = 'role-finance';
UPDATE role_templates SET name = '售后客服' WHERE id = 'role-service';

UPDATE role_templates SET remark = '负责日常订单与库存运营' WHERE id = 'role-ops';
UPDATE role_templates SET remark = '处理对账、回款与报表' WHERE id = 'role-finance';
UPDATE role_templates SET remark = '跟进工单，回访客户' WHERE id = 'role-service';

