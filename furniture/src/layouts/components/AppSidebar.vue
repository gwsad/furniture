<template>
  <aside class="app-sidebar">
    <div class="app-sidebar__brand">
      <span class="app-sidebar__brand-mark">F</span>
      <div class="app-sidebar__brand-text">
        <h1>FurniERP</h1>
        <p>家具供应链中台</p>
      </div>
    </div>
    <el-scrollbar class="app-sidebar__scroll">
      <el-menu
        :default-active="activePath"
        class="app-sidebar__menu"
        @select="handleSelect"
      >
        <el-menu-item v-for="item in menuItems" :key="item.path" :index="item.path">
          <component :is="resolveIcon(item.icon)" v-if="item.icon" class="app-sidebar__icon" />
          <span>{{ item.label }}</span>
        </el-menu-item>
      </el-menu>
    </el-scrollbar>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

type MenuItem = {
  path: string
  label: string
  icon?: string
}

const props = defineProps<{
  menuItems: MenuItem[]
  activePath: string
}>()

const router = useRouter()

const iconMap = computed(() => ElementPlusIconsVue as Record<string, unknown>)

const resolveIcon = (name?: string) => {
  if (!name) return null
  return iconMap.value[name]
}

const handleSelect = (path: string) => {
  if (path !== props.activePath) {
    router.push(path)
  }
}
</script>

<style scoped>
.app-sidebar {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #0f172a !important;
  background-image: none !important;
  color: #f9fafb !important;
}

.app-sidebar__brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  min-height: 88px;
}

.app-sidebar__brand-mark {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(135deg, #2563eb, #10b981);
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 18px;
}

.app-sidebar__brand-text h1 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.app-sidebar__brand-text p {
  margin: 0;
  font-size: 12px;
  color: rgba(249, 250, 251, 0.65);
}

.app-sidebar__scroll {
  flex: 1;
}

.app-sidebar__menu {
  border-right: none;
  background: transparent;
}

.app-sidebar :deep(.el-menu) {
  background-color: transparent !important;
  border-right: none;
}

.app-sidebar :deep(.el-menu-item) {
  color: rgba(249, 250, 251, 0.85) !important;
}

.app-sidebar :deep(.el-menu-item:hover) {
  background: rgba(59, 130, 246, 0.25) !important;
  color: #fff !important;
}

.app-sidebar :deep(.el-menu-item.is-active) {
  background: rgba(59, 130, 246, 0.18) !important;
  color: #fff !important;
}

.app-sidebar__icon {
  margin-right: 10px;
  font-size: 18px !important;
  width: 18px;
  height: 18px;
  color: inherit !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 1024px) {
  .app-sidebar {
    display: none;
  }
}
</style>
