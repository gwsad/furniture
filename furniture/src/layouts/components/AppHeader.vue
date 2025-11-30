<template>
  <header class="app-header">
    <div class="app-header__left">
      <el-input
        v-model="search"
        placeholder="搜索订单 / 客户 / 单据"
        clearable
        :prefix-icon="Search"
        class="app-header__search"
      />
    </div>
    <div class="app-header__right">
      <el-button type="primary" :icon="Plus">快速下单</el-button>
      <el-badge :value="3" class="app-header__badge">
        <el-button text :icon="Bell" circle />
      </el-badge>
      <el-dropdown @command="handleCommand">
        <div class="app-header__user-info">
          <el-avatar src="https://avatars.githubusercontent.com/u/00000000?v=4" size="default" />
          <div class="app-header__user">
            <span class="app-header__user-name">{{ auth.user?.name || '用户' }}</span>
            <span class="app-header__user-role">{{ auth.user?.roleName || auth.user?.role || '未设置' }}</span>
          </div>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="logout" divided>
              <el-icon><Switch /></el-icon>
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'
import { Bell, Plus, Search, Switch } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const search = ref('')
const auth = useAuthStore()

const handleCommand = (command: string) => {
  if (command === 'logout') {
    ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        auth.logout()
      })
      .catch(() => {
        // 取消操作
      })
  }
}
</script>

<style scoped>
.app-header {
  height: 64px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff;
  border-bottom: 1px solid #e5e7eb;
}

.app-header__left {
  flex: 1;
  max-width: 420px;
}

.app-header__search {
  width: 100%;
}

.app-header__right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.app-header__badge :deep(.el-button) {
  color: #606266;
}

.app-header__user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
  transition: background-color 0.2s;
}

.app-header__user-info:hover {
  background-color: #f5f7fa;
}

.app-header__user {
  display: flex;
  flex-direction: column;
  font-size: 12px;
  line-height: 1.2;
}

.app-header__user-name {
  font-weight: 600;
}

.app-header__user-role {
  color: #909399;
}

@media (max-width: 768px) {
  .app-header {
    flex-wrap: wrap;
    gap: 12px;
    height: auto;
    padding: 12px 16px;
  }

  .app-header__left {
    width: 100%;
    max-width: none;
  }

  .app-header__right {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
