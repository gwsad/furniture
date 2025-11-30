<template>
  <div class="inventory">
    <el-row :gutter="16">
      <el-col :xs="24" :lg="10" class="inventory__warehouses">
        <el-card shadow="hover" class="inventory__card">
          <template #header>
            <div class="inventory__card-header">
              <span>仓储概览</span>
              <el-tag type="info">平均周转 {{ inventory.averageTurnover }} 天</el-tag>
            </div>
          </template>
          <el-table :data="inventory.warehouses" border>
            <el-table-column prop="warehouse" label="仓库" />
            <el-table-column prop="manager" label="负责人" width="120" />
            <el-table-column prop="sku" label="SKU 数" width="100" />
            <el-table-column label="安全库存">
              <template #default="scope">
                <el-progress
                  :percentage="Math.round(scope.row.safetyRate * 100)"
                  :status="scope.row.safetyRate > 0.85 ? 'success' : scope.row.safetyRate > 0.75 ? 'warning' : 'exception'"
                />
              </template>
            </el-table-column>
          </el-table>
        </el-card>

        <el-card shadow="hover" class="inventory__card">
          <template #header>库存预警</template>
          <el-empty v-if="!inventory.lowSafetyWarehouses.length" description="暂无预警" />
          <el-timeline v-else>
            <el-timeline-item
              v-for="item in inventory.lowSafetyWarehouses"
              :key="item.warehouse"
              type="warning"
            >
              <div class="inventory__alert-item">
                <strong>{{ item.warehouse }}</strong>
                <span>安全库存达成率 {{ Math.round(item.safetyRate * 100) }}%</span>
                <span>负责人：{{ item.manager }}</span>
              </div>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>

      <el-col :xs="24" :lg="14">
        <el-card shadow="hover" class="inventory__card">
          <template #header>
            <div class="inventory__card-header">
              <span>物流路线追踪</span>
              <el-select v-model="inventory.activeRouteId" placeholder="选择路线" @change="inventory.selectRoute">
                <el-option v-for="route in inventory.routes" :key="route.id" :value="route.id" :label="`${route.orderId} · ${route.customer}`" />
              </el-select>
            </div>
          </template>

          <div class="inventory__logistics">
            <div class="inventory__map">
              <div class="inventory__map-view">
                <el-empty description="地图功能已移除" />
              </div>
            </div>

            <div class="inventory__panel" v-if="inventory.activeRoute">
              <h3>{{ inventory.activeRoute.orderId }}</h3>
              <p>客户：{{ inventory.activeRoute.customer }}</p>
              <p>司机：{{ inventory.activeRoute.driver }}</p>
              <p>预计到达：{{ inventory.activeRoute.estimatedArrival }}</p>
              <StatusTag :status="resolveLogisticsStatus(inventory.activeRoute.status)" :map="logisticsStatusMap" />
              <el-divider />
              <ol class="inventory__steps">
                <li v-for="point in inventory.activeRoute.points" :key="point.label">
                  {{ point.label }}
                </li>
              </ol>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import StatusTag from '@/components/common/StatusTag.vue'
import { useInventoryStore } from '@/stores/inventory'

const inventory = useInventoryStore()

type TagType = 'primary' | 'success' | 'info' | 'warning' | 'danger'

const logisticsStatusMap: Record<string, { label: string; type: TagType }> = {
  运输中: { label: '运输中', type: 'primary' },
  备货中: { label: '备货中', type: 'warning' },
  已签收: { label: '已签收', type: 'success' },
}


const resolveLogisticsStatus = (status: string) => status
</script>

<style scoped>
.inventory {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.inventory__card {
  margin-bottom: 16px;
}

.inventory__card:last-child {
  margin-bottom: 0;
}

.inventory__card-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.inventory__logistics {
  display: grid;
  gap: 16px;
  grid-template-columns: 2fr 1fr;
}

.inventory__map {
  min-height: 320px;
}

.inventory__map-view {
  height: 360px;
  border-radius: 12px;
  overflow: hidden;
}

.inventory__map-control {
  background: rgba(31, 41, 55, 0.9);
  color: #fff;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 13px;
}

.inventory__panel {
  background: #f9fafb;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.inventory__panel h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.inventory__panel p {
  margin: 0;
  color: #6b7280;
  font-size: 13px;
}

.inventory__steps {
  padding-left: 20px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: #374151;
}

.inventory__alert-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.inventory__alert-item strong {
  font-weight: 600;
}

@media (max-width: 1200px) {
  .inventory__logistics {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .inventory__card {
    margin-bottom: 12px;
  }
}
</style>
