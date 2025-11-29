<template>
  <div class="user-management">
    <el-card class="user-table-card">
      <template #header>
        <div class="card-header">
          <span>用户管理</span>
          <div class="header-actions">
            <el-input
              v-model="searchKeyword"
              placeholder="搜索用户名或邮箱"
              style="width: 300px; margin-right: 10px"
              clearable
              @clear="handleSearch"
              @keyup.enter="handleSearch"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button type="primary" @click="handleAddUser">新增用户</el-button>
          </div>
        </div>
      </template>
      
      <el-table
        :data="userStore.users"
        v-loading="userStore.loading"
        element-loading-text="加载中..."
        style="width: 100%"
        row-key="id"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="username" label="用户名" width="150" />
        <el-table-column prop="email" label="邮箱" />
        <el-table-column prop="role" label="角色" width="120">
          <template #default="{ row }">
            <el-tag :type="getRoleTagType(row.role)">
              {{ row.role }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="handleEditUser(row)">编辑</el-button>
            <el-button
              size="small"
              type="danger"
              @click="handleDeleteUser(row)"
              :disabled="row.id === currentUser?.id"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
    
    <!-- 新增/编辑用户对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
      @close="handleDialogClose"
    >
      <el-form
        ref="userFormRef"
        :model="currentUserForm"
        :rules="userFormRules"
        label-width="80px"
      >
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="currentUserForm.username"
            :disabled="isEditMode"
          />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="currentUserForm.email" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="currentUserForm.role" style="width: 100%">
            <el-option label="管理员" value="ADMIN" />
            <el-option label="普通用户" value="USER" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="currentUserForm.status" style="width: 100%">
            <el-option label="启用" value="ACTIVE" />
            <el-option label="禁用" value="INACTIVE" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="!isEditMode" label="密码" prop="password">
          <el-input
            v-model="currentUserForm.password"
            type="password"
            show-password
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitUser" :loading="submitLoading">
            确定
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox, FormInstance } from 'element-plus'
import { useUserStore } from '@/store/userStore'
import { User } from '@/types/user'
import { formatDate } from '@/utils/date'

// 用户状态管理
const userStore = useUserStore()

// 分页信息
const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

// 搜索关键字
const searchKeyword = ref('')

// 对话框相关
const dialogVisible = ref(false)
const dialogTitle = ref('')
const submitLoading = ref(false)
const isEditMode = ref(false)

// 当前用户表单数据
const currentUserForm = reactive({
  id: 0,
  username: '',
  email: '',
  role: 'USER',
  status: 'ACTIVE',
  password: ''
})

// 表单引用
const userFormRef = ref<FormInstance>()

// 表单验证规则
const userFormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度为3-20个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度为6-20个字符', trigger: 'blur' }
  ]
}

// 当前用户（用于判断是否可以删除自己）
const currentUser = computed(() => userStore.currentUser)

// 获取角色标签类型
const getRoleTagType = (role: string) => {
  switch (role) {
    case 'ADMIN':
      return 'danger'
    default:
      return 'info'
  }
}

// 获取状态标签类型
const getStatusTagType = (status: string) => {
  switch (status) {
    case 'ACTIVE':
      return 'success'
    case 'INACTIVE':
      return 'warning'
    default:
      return 'info'
  }
}

// 获取状态文本
const getStatusText = (status: string) => {
  switch (status) {
    case 'ACTIVE':
      return '启用'
    case 'INACTIVE':
      return '禁用'
    default:
      return '未知'
  }
}

// 处理搜索
const handleSearch = () => {
  pagination.page = 1
  fetchUsers()
}

// 处理新增用户
const handleAddUser = () => {
  dialogTitle.value = '新增用户'
  isEditMode.value = false
  // 重置表单
  Object.assign(currentUserForm, {
    id: 0,
    username: '',
    email: '',
    role: 'USER',
    status: 'ACTIVE',
    password: ''
  })
  dialogVisible.value = true
}

// 处理编辑用户
const handleEditUser = (user: User) => {
  dialogTitle.value = '编辑用户'
  isEditMode.value = true
  // 填充表单数据
  Object.assign(currentUserForm, {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    status: user.status,
    password: '' // 编辑时不显示密码
  })
  dialogVisible.value = true
}

// 处理删除用户
const handleDeleteUser = (user: User) => {
  ElMessageBox.confirm(
    `确定要删除用户 "${user.username}" 吗？此操作不可恢复！`,
    '警告',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(async () => {
      try {
        await userStore.removeUser(user.id)
        ElMessage.success('删除成功')
        // 如果删除的是当前用户，则退出登录
        if (user.id === currentUser.value?.id) {
          // 这里应该调用退出登录的方法
          // authStore.logout()
        }
      } catch (error) {
        ElMessage.error('删除失败')
      }
    })
    .catch(() => {
      // 用户取消删除
    })
}

// 处理对话框关闭
const handleDialogClose = () => {
  userFormRef.value?.resetFields()
}

// 处理提交用户（新增或编辑）
const handleSubmitUser = async () => {
  if (!userFormRef.value) return
  
  await userFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        submitLoading.value = true
        if (isEditMode.value) {
          // 编辑用户
          await userStore.editUser(currentUserForm.id, {
            username: currentUserForm.username,
            email: currentUserForm.email,
            role: currentUserForm.role,
            status: currentUserForm.status
          })
          ElMessage.success('用户更新成功')
        } else {
          // 新增用户
          await userStore.addUser({
            username: currentUserForm.username,
            email: currentUserForm.email,
            role: currentUserForm.role,
            status: currentUserForm.status,
            password: currentUserForm.password
          })
          ElMessage.success('用户创建成功')
        }
        dialogVisible.value = false
        // 重新加载用户列表
        await userStore.fetchUsers()
      } catch (error) {
        ElMessage.error(isEditMode.value ? '用户更新失败' : '用户创建失败')
      } finally {
        submitLoading.value = false
      }
    }
  })
}

// 处理分页大小变化
const handleSizeChange = (val: number) => {
  pagination.pageSize = val
  pagination.page = 1
  fetchUsers()
}

// 处理当前页变化
const handleCurrentChange = (val: number) => {
  pagination.page = val
  fetchUsers()
}

// 获取用户列表
const fetchUsers = async () => {
  try {
    userStore.loading = true
    const response = await userStore.fetchUsers({
      page: pagination.page,
      size: pagination.pageSize,
      keyword: searchKeyword.value
    })
    
    // 更新本地分页状态
    pagination.total = response.data.total || 0
  } catch (error) {
    console.error('获取用户列表失败:', error)
    ElMessage.error('获取用户列表失败')
  } finally {
    userStore.loading = false
  }
}

// 组件挂载时加载用户数据
onMounted(() => {
  fetchUsers()
})
</script>

<style scoped lang="scss">
.user-management {
  padding: 20px;
  
  .user-table-card {
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .header-actions {
      display: flex;
      align-items: center;
    }
  }
  
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>