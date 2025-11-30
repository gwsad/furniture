<template>
  <div class="reports">
    <el-card shadow="hover">
      <template #header>
        <div class="reports__header">
          <span>报表模板</span>
          <el-button type="primary">新建报表</el-button>
        </div>
      </template>

      <el-row :gutter="16">
        <el-col v-for="report in store.reports" :key="report.id" :xs="24" :md="12" :lg="8">
          <el-card class="reports__card" shadow="never">
            <h3>{{ report.title }}</h3>
            <p>维度：{{ report.dimensions.join(' / ') }}</p>
            <p>指标：{{ report.measures.join(' / ') }}</p>
            <el-tag type="info">{{ report.schedule }}</el-tag>
            <div class="reports__actions">
              <el-button link type="primary">查看</el-button>
              <el-button link type="success">导出</el-button>
              <el-button link type="warning">设为定时</el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useReportsStore } from '@/stores/reports'

const store = useReportsStore()
</script>

<style scoped>
.reports {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.reports__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.reports__card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
}

.reports__card h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.reports__card p {
  margin: 0;
  color: #6b7280;
  font-size: 13px;
}

.reports__actions {
  margin-top: auto;
  display: flex;
  gap: 12px;
}
</style>
