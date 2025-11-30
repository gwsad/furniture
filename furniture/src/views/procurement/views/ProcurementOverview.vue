<template>
  <div class="procurement">
    <el-card shadow="hover">
      <template #header>
        <div class="procurement__header">
          <span>采购单总览</span>
          <div class="procurement__controls">
            <el-radio-group v-model="store.status" size="large" @change="handleStatusChange">
              <el-radio-button label="all">全部</el-radio-button>
              <el-radio-button label="pending">待审批</el-radio-button>
              <el-radio-button label="processing">执行中</el-radio-button>
              <el-radio-button label="completed">已完成</el-radio-button>
            </el-radio-group>
            <el-button type="primary" :icon="DocumentAdd">创建采购单</el-button>
          </div>
        </div>
      </template>

      <div class="procurement__summary">
        <el-statistic title="待执行金额" :value="store.pendingAmount" value-style="font-weight:600;">
          <template #suffix>
            <span class="procurement__currency"> 元</span>
          </template>
        </el-statistic>
        <el-statistic title="总采购单数" :value="store.orders.length" />
      </div>

      <el-table :data="store.filtered" border stripe>
        <el-table-column prop="id" label="采购单号" width="160" />
        <el-table-column prop="supplier" label="供应商" min-width="160" />
        <el-table-column label="金额" width="140">
          <template #default="scope">
            ¥ {{ scope.row.amount.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="buyer" label="采购员" width="120" />
        <el-table-column prop="expectedDate" label="预计到货" width="140" />
        <el-table-column label="状态" width="120">
          <template #default="scope">
            <StatusTag :status="scope.row.status" :map="statusMap" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160">
          <template #default>
            <el-button link type="primary">审批</el-button>
            <el-button link type="success">入库</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { DocumentAdd } from '@element-plus/icons-vue'

import StatusTag from '@/components/common/StatusTag.vue'
import { useProcurementStore } from '@/stores/procurement'

const store = useProcurementStore()

type TagType = 'primary' | 'success' | 'info' | 'warning' | 'danger'

const statusMap: Record<string, { label: string; type: TagType }> = {
  pending: { label: '待审批', type: 'warning' },
  processing: { label: '执行中', type: 'primary' },
  completed: { label: '已完成', type: 'success' },
}

const handleStatusChange = (value: string | number | boolean) => {
  store.setStatus(String(value) as any)
}
</script>

<style scoped>
.procurement {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.procurement__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.procurement__controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.procurement__summary {
  display: flex;
  gap: 32px;
  margin-bottom: 16px;
}

.procurement__currency {
  margin-left: 4px;
  font-size: 12px;
  color: #6b7280;
}

@media (max-width: 1024px) {
  .procurement__header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .procurement__controls {
    flex-direction: column;
    align-items: flex-start;
  }

  .procurement__summary {
    flex-direction: column;
  }
}
</style>
