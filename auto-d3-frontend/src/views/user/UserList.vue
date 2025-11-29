<template>
  <div class="user-list">
    <h1>用户管理</h1>
    <div class="toolbar">
      <el-button type="primary" @click="handleCreate">新增用户</el-button>
    </div>
    <el-table :data="userList" style="width: 100%" v-loading="loading">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="email" label="邮箱" />
      <el-table-column prop="createdAt" label="创建时间" width="180" />
      <el-table-column label="操作" width="200">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
          <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      v-model:current-page="pagination.page"
      v-model:page-size="pagination.size"
      :page-sizes="[10, 20, 50]"
      :total="pagination.total"
      layout="total, sizes, prev, pager, next, jumper"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getUsers, deleteUser } from '@/api/modules/user'
import type { User } from '@/types/user'

// 用户列表
const userList = ref<User[]>([])
const loading = ref(false)

// 分页参数
const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

/**
 * 获取用户列表
 */
const searchKeyword = ref('')

const getUserList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      keyword: searchKeyword.value || undefined
    }
    
    const response = await getUsers(params)
    
    if (response.status === 200) {
      userList.value = response.data.items || []
      pagination.value.total = response.data.total || 0
    } else {
      ElMessage.error(response.statusText || '获取用户列表失败')
    }
  } catch (error: any) {
      console.error('获取用户列表失败:', error)
      ElMessage.error(error.message || '获取用户列表失败')
    } finally {
      loading.value = false
    }
  }

/**
 * 处理搜索
 */
// const handleSearch = () => {
//   pagination.value.page = 1
//   getUserList()
// }

/**
 * 处理分页大小变化
 */
const handleSizeChange = (val: number) => {
  pagination.value.size = val
  pagination.value.page = 1
  getUserList()
}

/**
 * 处理当前页变化
 */
const handleCurrentChange = (val: number) => {
  pagination.value.page = val
  getUserList()
}

/**
 * 处理创建用户
 */
const handleCreate = () => {
  ElMessage.info('创建用户功能待实现')
}

/**
 * 处理编辑用户
 */
const handleEdit = (row: User) => {
  ElMessage.info(`编辑用户 ${row.username}`)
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
        getUserList()
      } else {
        ElMessage.error(response.statusText || '删除失败')
      }
    } catch (error: any) {
      ElMessage.error(error.message || '删除失败')
    }
  }).catch(() => {
    // 取消删除
  })
}

// 组件挂载时获取用户列表
onMounted(() => {
  getUserList()
})
</script>

<style scoped>
.user-list {
  padding: 20px;
}

.toolbar {
  margin-bottom: 20px;
  text-align: right;
}
</style>