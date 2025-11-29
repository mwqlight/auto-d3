<template>
  <div class="organization-container">
    <el-card class="organization-card">
      <template #header>
        <div class="card-header">
          <span>组织管理</span>
          <el-button type="primary" @click="handleCreate">新增组织</el-button>
        </div>
      </template>
      <el-table :data="organizations" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="组织名称" />
        <el-table-column prop="description" label="描述" />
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

// 组织数据
const organizations = ref([
  {
    id: 1,
    name: '技术部',
    description: '负责产品研发和技术支持',
    createdAt: '2023-01-15'
  },
  {
    id: 2,
    name: '市场部',
    description: '负责市场推广和品牌建设',
    createdAt: '2023-02-20'
  },
  {
    id: 3,
    name: '人事部',
    description: '负责人力资源管理和员工关系',
    createdAt: '2023-03-10'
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

// 处理新增组织
const handleCreate = () => {
  ElMessage.info('新增组织功能待实现')
}

// 处理编辑组织
const handleEdit = (row: any) => {
  ElMessage.info(`编辑组织: ${row.name}`)
}

// 处理删除组织
const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除组织 "${row.name}" 吗？`, '提示', {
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
  // 这里应该调用API获取组织数据
})
</script>

<style scoped>
.organization-container {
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