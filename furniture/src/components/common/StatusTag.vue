<template>
  <el-tag :type="tagType" round effect="light">
    {{ label }}
  </el-tag>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  status: string
  map?: Record<string, { label: string; type?: 'primary' | 'success' | 'info' | 'warning' | 'danger' }>
}>()

const defaultMap: Record<string, { label: string; type?: 'primary' | 'success' | 'info' | 'warning' | 'danger' }> = {
  pending: { label: '待处理', type: 'warning' },
  processing: { label: '处理中', type: 'primary' },
  completed: { label: '已完成', type: 'success' },
  cancelled: { label: '已取消', type: 'info' },
  delayed: { label: '延迟', type: 'danger' },
}

const meta = computed(
  () => props.map?.[props.status] ?? defaultMap[props.status] ?? { label: props.status },
)

const label = computed(() => meta.value.label)
const tagType = computed(() => meta.value.type)
</script>
