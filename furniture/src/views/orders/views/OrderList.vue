<template>
  <div class="orders">
    <el-card class="orders__filters" shadow="hover">
      <div class="orders__filters-row">
        <el-input
          v-model="orders.keyword"
          clearable
          placeholder="搜索订单号 / 客户 / 渠道"
          :prefix-icon="Search"
          @input="handleKeywordInput"
        />
        <el-radio-group v-model="orders.status" size="large" @change="handleStatusChange">
          <el-radio-button label="all">全部</el-radio-button>
          <el-radio-button label="pending">待处理</el-radio-button>
          <el-radio-button label="processing">处理中</el-radio-button>
          <el-radio-button label="completed">已完成</el-radio-button>
        </el-radio-group>
        <el-button type="primary" :icon="CirclePlus">创建订单</el-button>
      </div>
      <div class="orders__summary">
        <div class="orders__summary-item" v-if="canViewAmount">
          <span>筛选订单金额</span>
          <strong>¥ {{ orders.summary.totalAmount.toLocaleString() }}</strong>
        </div>
        <div class="orders__summary-item">
          <span>待处理</span>
          <strong>{{ orders.summary.pendingCount }}</strong>
        </div>
        <div class="orders__summary-item">
          <span>进行中</span>
          <strong>{{ orders.summary.processingCount }}</strong>
        </div>
        <div class="orders__summary-item">
          <span>已完成</span>
          <strong>{{ orders.summary.completedCount }}</strong>
        </div>
      </div>
    </el-card>

    <el-card shadow="hover">
      <template #header>
        <div class="orders__table-header">
          <span>订单列表</span>
          <div class="orders__actions">
            <el-button text>导出 Excel</el-button>
            <el-button text>批量发货</el-button>
          </div>
        </div>
      </template>
      <el-table :data="orders.filteredOrders" border stripe>
        <el-table-column prop="id" label="订单号" width="160" fixed="left" />
        <el-table-column prop="customer" label="客户" min-width="180" />
        <el-table-column v-if="canViewAmount" label="订单金额" width="140">
          <template #default="scope">
            ¥ {{ scope.row.amount.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="channel" label="渠道" width="120" />
        <el-table-column label="订单状态" width="130">
          <template #default="scope">
            <StatusTag :status="scope.row.status" />
          </template>
        </el-table-column>
        <el-table-column prop="deliveryStatus" label="物流状态" width="120" />
        <el-table-column prop="createdAt" label="下单时间" width="170" />
        <el-table-column label="操作" width="160" fixed="right">
          <template #default>
            <el-button link type="primary">查看</el-button>
            <el-button link type="danger">取消</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CirclePlus, Search } from '@element-plus/icons-vue'

import StatusTag from '@/components/common/StatusTag.vue'
import { useOrdersStore } from '@/stores/orders'
import { useAuthStore } from '@/stores/auth'
import { PERMISSIONS } from '@/utils/permissions'

const orders = useOrdersStore()
const authStore = useAuthStore()

// 检查是否可以查看金额
const canViewAmount = computed(() => {
  return authStore.isAdmin || authStore.hasPermission(PERMISSIONS.FINANCE_VIEW)
})

const handleStatusChange = (value: string | number | boolean) => {
  orders.setStatus(String(value) as any)
}

const handleKeywordInput = (value: string) => {
  orders.setKeyword(value)
}
</script>

<style scoped>
.orders {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.orders__filters {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.orders__filters-row {
  display: grid;
  gap: 16px;
  align-items: center;
  grid-template-columns: 1fr auto auto;
}

.orders__summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}

.orders__summary-item {
  background: #f3f4f6;
  border-radius: 12px;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.orders__summary-item span {
  color: #6b7280;
  font-size: 13px;
}

.orders__summary-item strong {
  font-size: 18px;
  font-weight: 600;
}

.orders__table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.orders__table-header span {
  font-weight: 600;
}

.orders__actions {
  display: flex;
  gap: 12px;
}

@media (max-width: 1024px) {
  .orders__filters-row {
    grid-template-columns: 1fr;
    align-items: stretch;
  }

  .orders__filters-row > * {
    width: 100%;
  }
}
</style>
