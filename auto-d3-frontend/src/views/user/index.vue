<template>
  <div class="user-management-container">
    <el-card class="user-card">
      <template #header>
        <div class="card-header">
          <span>用户管理</span>
          <el-button type="primary" @click="handleCreateUser">新增用户</el-button>
        </div>
      </template>
      
      <el-table :data="userData" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="username" label="用户名" />
        <el-table-column prop="email" label="邮箱" />
        <el-table-column prop="createTime" label="创建时间" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
    
    <!-- 用户编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
      <el-form :model="currentUser" :rules="userRules" ref="userFormRef" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="currentUser.username" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="currentUser.email" />
        </el-form-item>
        <el-form-item label="密码" prop="password" v-if="isCreating">
          <el-input v-model="currentUser.password" type="password" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveUser">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getUsers, createUser, updateUser, deleteUser } from '@/api/modules/user'
import type { User } from '@/types/user'

// 用户数据
const userData = ref<User[]>([])

// 加载状态
const loading = ref(false)

// 分页信息
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

// 对话框相关
const dialogVisible = ref(false)
const dialogTitle = ref('')
const isCreating = ref(false)

// 当前编辑的用户
const currentUser = reactive({
  id: 0,
  username: '',
  email: '',
  password: ''
})

// 表单引用
const userFormRef = ref()

// 表单验证规则
const userRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

/**
 * 获取用户列表
 */
const fetchUsers = async () => {
  try {
    loading.value = true
    const response = await getUsers({
      page: pagination.currentPage,
      size: pagination.pageSize
    })
    
    // 检查响应状态
    if (response.status === 200) {
      userData.value = response.data.items || []
      pagination.total = response.data.total || 0
    } else {
      ElMessage.error(response.statusText || '获取用户列表失败')
    }
  } catch (error: any) {
    ElMessage.error(error.message || '获取用户列表失败')
  } finally {
    loading.value = false
  }
}

/**
 * 处理创建用户
 */
const handleCreateUser = () => {
  isCreating.value = true
  dialogTitle.value = '新增用户'
  // 重置表单数据
  Object.assign(currentUser, {
    id: 0,
    username: '',
    email: '',
    password: ''
  })
  dialogVisible.value = true
}

/**
 * 处理编辑用户
 */
const handleEdit = (row: User) => {
  isCreating.value = false
  dialogTitle.value = '编辑用户'
  // 填充表单数据
  Object.assign(currentUser, {
    id: row.id,
    username: row.username,
    email: row.email,
    password: '' // 编辑时不显示密码
  })
  dialogVisible.value = true
}

/**
 * 处理删除用户
 */
const handleDelete = (row: User) => {
  ElMessageBox.confirm(
    `确定要删除用户 ${row.username} 吗？`,
    '确认删除',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      const response = await deleteUser(row.id)
      
      if (response.status === 200) {
        ElMessage.success('删除成功')
        fetchUsers() // 刷新列表
      } else {
        ElMessage.error(response.statusText || '删除失败')
      }
    } catch (error: any) {
      ElMessage.error(error.message || '删除失败')
    }
  }).catch(() => {
    // 用户取消删除
  })
}

/**
 * 保存用户（新增或更新）
 */
const saveUser = async () => {
  if (!userFormRef.value) return
  
  await userFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      try {
        let response
        
        if (isCreating.value) {
          // 新增用户
          response = await createUser({
            username: currentUser.username,
            email: currentUser.email,
            password: currentUser.password
          })
        } else {
          // 更新用户
          response = await updateUser(currentUser.id, {
            username: currentUser.username,
            email: currentUser.email
          })
        }
        
        if (response.status === 200) {
          ElMessage.success(isCreating.value ? '新增成功' : '更新成功')
          dialogVisible.value = false
          fetchUsers() // 刷新列表
        } else {
          ElMessage.error(response.statusText || (isCreating.value ? '新增失败' : '更新失败'))
        }
      } catch (error: any) {
        ElMessage.error(error.message || (isCreating.value ? '新增失败' : '更新失败'))
      }
    }
  })
}

/**
 * 处理分页大小变化
 */
const handleSizeChange = (val: number) => {
  pagination.pageSize = val
  fetchUsers()
}

/**
 * 处理当前页变化
 */
const handleCurrentChange = (val: number) => {
  pagination.currentPage = val
  fetchUsers()
}

// 组件挂载时获取用户列表
onMounted(() => {
  fetchUsers()
})
</script>

<style scoped>
.user-management-container {
  padding: 20px;
  background-color: #f5f5f5;
  min-height: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>