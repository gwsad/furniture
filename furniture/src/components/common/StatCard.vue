<template>
  <el-card class="stat-card" shadow="hover">
    <div class="stat-card__header">
      <span class="stat-card__title">{{ title }}</span>
      <slot name="icon" />
    </div>
    <div class="stat-card__value">{{ value }}</div>
    <div class="stat-card__meta">
      <span :class="['stat-card__trend', trendClass]">
        {{ trendPrefix }}{{ Math.abs(change) }}%
      </span>
      <span class="stat-card__caption">较上周期</span>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  value: string | number
  change: number
}>()

const trendClass = computed(() => {
  if (props.change > 0) return 'is-up'
  if (props.change < 0) return 'is-down'
  return ''
})

const trendPrefix = computed(() => {
  if (props.change > 0) return '+'
  if (props.change < 0) return '-'
  return ''
})
</script>

<style scoped>
.stat-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 12px 24px -18px rgba(15, 23, 42, 0.45);
}

.stat-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  color: #6b7280;
  font-size: 14px;
}

.stat-card__title {
  font-weight: 500;
}

.stat-card__value {
  font-size: 32px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 16px;
}

.stat-card__meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}

.stat-card__trend {
  font-weight: 600;
}

.stat-card__trend.is-up {
  color: #22c55e;
}

.stat-card__trend.is-down {
  color: #ef4444;
}

.stat-card__caption {
  color: #9ca3af;
}
</style>
