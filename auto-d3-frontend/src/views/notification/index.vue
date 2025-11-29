<template>
  <div class="notification-container">
    <el-card class="notification-card">
      <template #header>
        <div class="card-header">
          <span>通知管理</span>
          <el-button type="primary" @click="handleCreate">新增通知</el-button>
        </div>
      </template>
      <el-table :data="notifications" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="通知标题" />
        <el-table-column prop="content" label="内容" />
        <el-table-column prop="type" label="类型">
          <template #default="scope">
            <el-tag :type="getTagType(scope.row.type)">
              {{ scope.row.type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="180" />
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
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 通知数据
const notifications = ref([
  {
    id: 1,
    title: '系统升级通知',
    content: '系统将于今晚凌晨2点进行升级维护',
    type: '系统通知',
    createdAt: '2023-01-15 10:30:00'
  },
  {
    id: 2,
    title: '节假日安排',
    content: '春节放假时间为1月21日至27日',
    type: '公告',
    createdAt: '2023-01-10 09:15:00'
  },
  {
    id: 3,
    title: '安全提醒',
    content: '请定期修改密码，提高账户安全性',
    type: '安全提醒',
    createdAt: '2023-01-05 14:20:00'
  }
])

// 分页
const pagination = ref({
  currentPage: 1,
  pageSize: 10,
  total: 3
})

// 加载状态
const loading = ref(false)

// 获取标签类型
const getTagType = (type: string) => {
  switch (type) {
    case '系统通知':
      return 'primary'
    case '公告':
      return 'success'
    case '安全提醒':
      return 'warning'
    default:
      return 'info'
  }
}

// 处理新增通知
const handleCreate = () => {
  ElMessage.info('新增通知功能待实现')
}

// 处理编辑通知
const handleEdit = (row: any) => {
  ElMessage.info(`编辑通知: ${row.title}`)
}

// 处理删除通知
const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除通知 "${row.title}" 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}

// 处理分页大小变化
const handleSizeChange = (val: number) => {
  pagination.value.pageSize = val
  // 这里应该重新获取数据
}

// 处理当前页变化
const handleCurrentChange = (val: number) => {
  pagination.value.currentPage = val
  // 这里应该重新获取数据
}

// 组件挂载时获取数据
onMounted(() => {
  // 这里应该调用API获取通知数据
})
</script>

<style scoped>
.notification-container {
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