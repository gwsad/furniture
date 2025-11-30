<template>
  <div class="dashboard">
    <section class="dashboard__metrics">
      <el-row :gutter="16">
        <el-col v-for="metric in visibleMetrics" :key="metric.id" :xs="24" :sm="12" :lg="6">
          <StatCard :title="metric.title" :value="metric.value" :change="metric.change" />
        </el-col>
      </el-row>
    </section>

    <section class="dashboard__content">
      <el-row :gutter="16">
        <el-col :xs="24" :lg="12">
          <el-card shadow="hover">
            <template #header>今日待办</template>
            <el-timeline>
              <el-timeline-item
                v-for="todo in dashboard.todoList"
                :key="todo.id"
                type="primary"
                :timestamp="todo.deadline"
              >
                <div class="dashboard__todo-item">
                  <h4>{{ todo.title }}</h4>
                  <p>{{ todo.owner }}</p>
                </div>
              </el-timeline-item>
            </el-timeline>
          </el-card>
        </el-col>
        <el-col :xs="24" :lg="12">
          <el-card shadow="hover">
            <template #header>最新订单</template>
            <el-table :data="dashboard.recentOrders" border>
              <el-table-column prop="id" label="订单号" width="150" />
              <el-table-column prop="customer" label="客户" />
              <el-table-column v-if="canViewAmount" label="金额" width="120">
                <template #default="scope">
                  ¥ {{ scope.row.amount.toLocaleString() }}
                </template>
              </el-table-column>
              <el-table-column label="状态" width="120">
                <template #default="scope">
                  <StatusTag :status="scope.row.status" />
                </template>
              </el-table-column>
            </el-table>
          </el-card>
        </el-col>
      </el-row>
    </section>

    <section class="dashboard__alerts">
      <el-card shadow="hover">
        <template #header>库存预警仓库</template>
        <el-table :data="dashboard.warehouseAlerts" border>
          <el-table-column prop="warehouse" label="仓库" />
          <el-table-column prop="manager" label="负责人" width="120" />
          <el-table-column label="SKU 数" width="100">
            <template #default="scope">
              {{ scope.row.sku }}
            </template>
          </el-table-column>
          <el-table-column label="安全库存达成" width="150">
            <template #default="scope">
              <el-progress :percentage="Math.round(scope.row.safetyRate * 100)" :status="progressStatus(scope.row.safetyRate)" />
            </template>
          </el-table-column>
          <el-table-column prop="turnoverDays" label="周转天数" width="120" />
        </el-table>
      </el-card>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDashboardStore } from '@/stores/dashboard'
import { useAuthStore } from '@/stores/auth'
import { PERMISSIONS } from '@/utils/permissions'
import StatCard from '@/components/common/StatCard.vue'
import StatusTag from '@/components/common/StatusTag.vue'

const dashboard = useDashboardStore()
const authStore = useAuthStore()

// 检查是否可以查看金额
const canViewAmount = computed(() => {
  return authStore.isAdmin || authStore.hasPermission(PERMISSIONS.FINANCE_VIEW)
})

// 过滤指标，员工不能看到金额相关指标
const visibleMetrics = computed(() => {
  if (canViewAmount.value) {
    return dashboard.metrics
  }
  // 只显示非金额指标
  return dashboard.metrics.filter(metric => 
    metric.id === 'inventory-alert' || 
    metric.id === 'shipment-pending'
  )
})

const progressStatus = (rate: number) => {
  if (rate >= 0.9) return 'success'
  if (rate >= 0.75) return 'warning'
  return 'exception'
}
</script>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.dashboard__metrics {
  width: 100%;
}

.dashboard__todo-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dashboard__todo-item h4 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.dashboard__todo-item p {
  margin: 0;
  color: #6b7280;
  font-size: 13px;
}

.dashboard__alerts :deep(.el-progress-bar__innerText) {
  color: #fff;
}
</style>
