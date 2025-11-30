<template>
  <div class="finance">
    <el-row :gutter="16">
      <el-col :xs="24" :md="12" :lg="6">
        <el-card class="finance__card" shadow="hover">
          <span class="finance__card-title">本月收入</span>
          <strong>¥ {{ store.summary.revenue.toLocaleString() }}</strong>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="12" :lg="6">
        <el-card class="finance__card" shadow="hover">
          <span class="finance__card-title">本月成本</span>
          <strong>¥ {{ store.summary.cost.toLocaleString() }}</strong>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="12" :lg="6">
        <el-card class="finance__card" shadow="hover">
          <span class="finance__card-title">毛利率</span>
          <strong>{{ (store.summary.grossMargin * 100).toFixed(1) }}%</strong>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="12" :lg="6">
        <el-card class="finance__card" shadow="hover">
          <span class="finance__card-title">现金余额</span>
          <strong>¥ {{ store.summary.cashBalance.toLocaleString() }}</strong>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="hover">
      <template #header>
        <div class="finance__header">
          <span>应收 / 应付账款</span>
          <el-space>
            <el-tag type="success">应收 ¥ {{ store.receivableTotal.toLocaleString() }}</el-tag>
            <el-tag type="warning">应付 ¥ {{ store.payableTotal.toLocaleString() }}</el-tag>
            <el-tag type="info">净现金流 ¥ {{ store.netCashflow.toLocaleString() }}</el-tag>
          </el-space>
        </div>
      </template>

      <el-table :data="store.bills" border stripe>
        <el-table-column prop="id" label="账单号" width="160" />
        <el-table-column prop="type" label="类型" width="110">
          <template #default="scope">
            <StatusTag :status="scope.row.type" :map="billTypeMap" />
          </template>
        </el-table-column>
        <el-table-column prop="partner" label="往来单位" min-width="160" />
        <el-table-column label="金额" width="140">
          <template #default="scope">
            ¥ {{ scope.row.amount.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="dueDate" label="到期日" width="150" />
        <el-table-column prop="status" label="状态" width="120">
          <template #default="scope">
            <StatusTag :status="scope.row.status" :map="billStatusMap" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160">
          <template #default>
            <el-button link type="primary">查看单据</el-button>
            <el-button link type="success">发起审批</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import StatusTag from '@/components/common/StatusTag.vue'
import { useFinanceStore } from '@/stores/finance'

const store = useFinanceStore()

type TagType = 'primary' | 'success' | 'info' | 'warning' | 'danger'

const billTypeMap: Record<string, { label: string; type: TagType }> = {
  receivable: { label: '应收', type: 'success' },
  payable: { label: '应付', type: 'warning' },
}

const billStatusMap: Record<string, { label: string; type: TagType }> = {
  pending: { label: '待确认', type: 'warning' },
  processing: { label: '处理中', type: 'primary' },
  completed: { label: '已完成', type: 'success' },
}
</script>

<style scoped>
.finance {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.finance__card {
  border-radius: 16px;
  text-align: left;
}

.finance__card-title {
  display: block;
  color: #6b7280;
  margin-bottom: 8px;
}

.finance__card strong {
  display: block;
  font-size: 24px;
  font-weight: 700;
}

.finance__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

@media (max-width: 768px) {
  .finance__header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}
</style>
