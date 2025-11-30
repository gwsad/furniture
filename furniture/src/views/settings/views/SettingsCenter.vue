<template>
  <div class="settings">
    <el-card shadow="hover">
      <template #header>
        <div class="settings__header">
          <span>角色权限模板</span>
          <el-button type="primary" :icon="Plus" @click="handleCreate">新增角色</el-button>
        </div>
      </template>

      <el-table :data="store.roles" border v-loading="store.loading">
        <el-table-column prop="name" label="角色名称" width="160" />
        <el-table-column prop="permissions" label="权限范围">
          <template #default="scope">
            <el-tag v-for="permission in scope.row.permissions" :key="permission" type="info" class="settings__tag">
              {{ permission }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="200" />
        <el-table-column label="操作" width="160">
          <template #default="scope">
            <el-button link type="primary" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 角色编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
      @close="handleDialogClose"
    >
      <el-form :model="formData" label-width="100px">
        <el-form-item label="角色名称" required>
          <el-input v-model="formData.name" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="权限配置" required>
          <el-checkbox-group v-model="formData.permissions" class="settings__permissions">
            <div class="settings__permission-group" v-for="group in permissionGroups" :key="group.label">
              <div class="settings__permission-group-label">{{ group.label }}</div>
              <el-checkbox
                v-for="permission in group.permissions"
                :key="permission.value"
                :label="permission.value"
              >
                {{ permission.label }}
              </el-checkbox>
            </div>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="备注">
          <el-input
            v-model="formData.remark"
            type="textarea"
            :rows="3"
            placeholder="请输入备注信息"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { useSettingsStore } from '@/stores/settings'
import { PERMISSIONS } from '@/utils/permissions'

const store = useSettingsStore()

const dialogVisible = ref(false)
const editingId = ref<string | null>(null)

const dialogTitle = computed(() => editingId.value ? '编辑角色' : '新增角色')

const formData = reactive({
  name: '',
  permissions: [] as string[],
  remark: '',
})

// 权限分组配置
const permissionGroups = [
  {
    label: '仪表盘',
    permissions: [
      { value: PERMISSIONS.DASHBOARD_VIEW, label: '查看仪表盘' },
    ],
  },
  {
    label: '订单管理',
    permissions: [
      { value: PERMISSIONS.ORDERS_VIEW, label: '查看订单' },
      { value: PERMISSIONS.ORDERS_CREATE, label: '创建订单' },
      { value: PERMISSIONS.ORDERS_EDIT, label: '编辑订单' },
      { value: PERMISSIONS.ORDERS_DELETE, label: '删除订单' },
    ],
  },
  {
    label: '库存与物流',
    permissions: [
      { value: PERMISSIONS.INVENTORY_VIEW, label: '查看库存' },
      { value: PERMISSIONS.INVENTORY_EDIT, label: '编辑库存' },
    ],
  },
  {
    label: '采购管理',
    permissions: [
      { value: PERMISSIONS.PROCUREMENT_VIEW, label: '查看采购' },
      { value: PERMISSIONS.PROCUREMENT_CREATE, label: '创建采购单' },
      { value: PERMISSIONS.PROCUREMENT_EDIT, label: '编辑采购单' },
    ],
  },
  {
    label: '财务结算',
    permissions: [
      { value: PERMISSIONS.FINANCE_VIEW, label: '查看财务（含金额）' },
      { value: PERMISSIONS.FINANCE_CREATE, label: '创建账单' },
      { value: PERMISSIONS.FINANCE_EDIT, label: '编辑账单' },
    ],
  },
  {
    label: '客户与售后',
    permissions: [
      { value: PERMISSIONS.CUSTOMERS_VIEW, label: '查看客户' },
      { value: PERMISSIONS.CUSTOMERS_EDIT, label: '编辑客户' },
    ],
  },
  {
    label: '报表中心',
    permissions: [
      { value: PERMISSIONS.REPORTS_VIEW, label: '查看报表' },
      { value: PERMISSIONS.REPORTS_GENERATE, label: '生成报表' },
    ],
  },
  {
    label: '系统设置',
    permissions: [
      { value: PERMISSIONS.SETTINGS_VIEW, label: '查看设置' },
      { value: PERMISSIONS.SETTINGS_EDIT, label: '编辑设置' },
      { value: PERMISSIONS.USERS_MANAGE, label: '用户管理' },
    ],
  },
]

const handleCreate = () => {
  editingId.value = null
  formData.name = ''
  formData.permissions = []
  formData.remark = ''
  dialogVisible.value = true
}

const handleEdit = (role: any) => {
  editingId.value = role.id
  formData.name = role.name
  formData.permissions = [...role.permissions]
  formData.remark = role.remark || ''
  dialogVisible.value = true
}

const handleDelete = async (role: any) => {
  try {
    await ElMessageBox.confirm(`确定要删除角色 "${role.name}" 吗？`, '确认删除', {
      type: 'warning',
    })
    await store.deleteRole(role.id)
    ElMessage.success('删除成功')
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '删除失败')
    }
  }
}

const handleSubmit = async () => {
  if (!formData.name) {
    ElMessage.warning('请输入角色名称')
    return
  }
  if (formData.permissions.length === 0) {
    ElMessage.warning('请至少选择一个权限')
    return
  }

  try {
    if (editingId.value) {
      await store.updateRole(editingId.value, formData)
      ElMessage.success('更新成功')
    } else {
      await store.createRole(formData)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
  } catch (error: any) {
    ElMessage.error(error.message || '操作失败')
  }
}

const handleDialogClose = () => {
  editingId.value = null
  formData.name = ''
  formData.permissions = []
  formData.remark = ''
}
</script>

<style scoped>
.settings {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.settings__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.settings__tag {
  margin-right: 8px;
  margin-bottom: 6px;
}

.settings__permissions {
  width: 100%;
}

.settings__permission-group {
  margin-bottom: 20px;
  padding: 12px;
  background-color: #f5f7fa;
  border-radius: 4px;
}

.settings__permission-group-label {
  font-weight: 600;
  margin-bottom: 8px;
  color: #303133;
}

.settings__permission-group :deep(.el-checkbox) {
  display: block;
  margin-bottom: 8px;
  margin-left: 0;
  margin-right: 12px;
}
</style>
