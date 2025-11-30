<template>
  <div class="customers">
    <el-row :gutter="16">
      <el-col :xs="24" :lg="8">
        <el-card shadow="hover">
          <template #header>工单状态概览</template>
          <el-progress
            type="dashboard"
            :percentage="percentageCompleted"
            color="#10b981"
            :width="180"
          />
          <ul class="customers__status-list">
            <li>待处理：{{ store.statusDistribution.pending }} 单</li>
            <li>处理中：{{ store.statusDistribution.processing }} 单</li>
            <li>已完成：{{ store.statusDistribution.completed }} 单</li>
          </ul>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="16">
        <el-card shadow="hover">
          <template #header>
            <div class="customers__header">
              <span>售后工单</span>
              <el-button type="primary">新建工单</el-button>
            </div>
          </template>
          <el-table :data="store.tickets" border stripe>
            <el-table-column prop="id" label="工单号" width="140" />
            <el-table-column prop="customer" label="客户" min-width="160" />
            <el-table-column prop="type" label="问题类型" width="140" />
            <el-table-column label="状态" width="120">
              <template #default="scope">
                <StatusTag :status="scope.row.status" :map="statusMap" />
              </template>
            </el-table-column>
            <el-table-column prop="assignedTo" label="负责人" width="120" />
            <el-table-column prop="createdAt" label="创建时间" width="170" />
            <el-table-column label="操作" width="160">
              <template #default>
                <el-button link type="primary">查看</el-button>
                <el-button link type="success">完成</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import StatusTag from '@/components/common/StatusTag.vue'
import { useCustomersStore } from '@/stores/customers'

const store = useCustomersStore()

type TagType = 'primary' | 'success' | 'info' | 'warning' | 'danger'

const statusMap: Record<string, { label: string; type: TagType }> = {
  pending: { label: '待处理', type: 'warning' },
  processing: { label: '处理中', type: 'primary' },
  completed: { label: '已完成', type: 'success' },
}

const totalTickets = computed(
  () =>
    store.statusDistribution.pending +
    store.statusDistribution.processing +
    store.statusDistribution.completed,
)

const percentageCompleted = computed(() => {
  if (!totalTickets.value) return 0
  return Math.round((store.statusDistribution.completed / totalTickets.value) * 100)
})
</script>

<style scoped>
.customers {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.customers__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.customers__status-list {
  list-style: none;
  padding: 0;
  margin: 16px 0 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: #6b7280;
}
</style>
