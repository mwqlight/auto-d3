<template>
  <div class="message-container">
    <el-card class="message-card">
      <template #header>
        <div class="card-header">
          <span>消息中心</span>
          <el-button type="primary" @click="handleCreate">发送消息</el-button>
        </div>
      </template>
      <el-table :data="messages" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="消息标题" />
        <el-table-column prop="sender" label="发送者" />
        <el-table-column prop="receiver" label="接收者" />
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag :type="scope.row.status === '已读' ? 'success' : 'warning'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="发送时间" width="180" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" @click="handleView(scope.row)">查看</el-button>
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

// 消息数据
const messages = ref([
  {
    id: 1,
    title: '系统维护通知',
    sender: '系统管理员',
    receiver: '全体用户',
    status: '已读',
    createdAt: '2023-01-15 10:30:00'
  },
  {
    id: 2,
    title: '新功能上线',
    sender: '产品团队',
    receiver: '技术部',
    status: '未读',
    createdAt: '2023-02-20 14:15:00'
  },
  {
    id: 3,
    title: '会议邀请',
    sender: '人事部',
    receiver: '全体员工',
    status: '未读',
    createdAt: '2023-03-10 09:00:00'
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

// 处理发送消息
const handleCreate = () => {
  ElMessage.info('发送消息功能待实现')
}

// 处理查看消息
const handleView = (row: any) => {
  ElMessage.info(`查看消息: ${row.title}`)
}

// 处理删除消息
const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除消息 "${row.title}" 吗？`, '提示', {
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
  // 这里应该调用API获取消息数据
})
</script>

<style scoped>
.message-container {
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