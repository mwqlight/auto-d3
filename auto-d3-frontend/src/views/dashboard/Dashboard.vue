<template>
  <div class="dashboard">
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon bg-primary">
              <el-icon><User /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.userCount }}</div>
              <div class="stat-label">用户总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon bg-success">
              <el-icon><TrendCharts /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.activeUserCount }}</div>
              <div class="stat-label">活跃用户</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon bg-warning">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.documentCount }}</div>
              <div class="stat-label">文档数量</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon bg-danger">
              <el-icon><Warning /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.alertCount }}</div>
              <div class="stat-label">待处理告警</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" class="charts-row">
      <el-col :span="16">
        <el-card class="chart-card">
          <template #header>
            <div class="card-header">
              <span>用户增长趋势</span>
            </div>
          </template>
          <div class="chart-container">
            <div ref="userGrowthChartRef" class="chart-wrapper"></div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="8">
        <el-card class="chart-card">
          <template #header>
            <div class="card-header">
              <span>用户角色分布</span>
            </div>
          </template>
          <div class="chart-container">
            <div ref="userRoleChartRef" class="chart-wrapper"></div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" class="recent-activity-row">
      <el-col :span="24">
        <el-card class="activity-card">
          <template #header>
            <div class="card-header">
              <span>最近活动</span>
            </div>
          </template>
          <el-table :data="recentActivities" style="width: 100%">
            <el-table-column prop="time" label="时间" width="180">
              <template #default="{ row }">
                {{ formatDate(row.time) }}
              </template>
            </el-table-column>
            <el-table-column prop="user" label="用户" width="120" />
            <el-table-column prop="action" label="操作" />
            <el-table-column prop="resource" label="资源" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import { User, TrendCharts, Document, Warning } from '@element-plus/icons-vue'
import * as echarts from 'echarts'
import { formatDate } from '@/utils/date'

// 图表引用
const userGrowthChartRef = ref<HTMLDivElement | null>(null)
const userRoleChartRef = ref<HTMLDivElement | null>(null)

// 图表实例
let userGrowthChart: echarts.ECharts | null = null
let userRoleChart: echarts.ECharts | null = null

// 统计数据
const stats = reactive({
  userCount: 1280,
  activeUserCount: 960,
  documentCount: 4200,
  alertCount: 5
})

// 最近活动数据
const recentActivities = ref([
  {
    time: new Date(Date.now() - 1000 * 60 * 5),
    user: '张三',
    action: '创建',
    resource: '项目报告'
  },
  {
    time: new Date(Date.now() - 1000 * 60 * 30),
    user: '李四',
    action: '更新',
    resource: '用户权限'
  },
  {
    time: new Date(Date.now() - 1000 * 60 * 60),
    user: '王五',
    action: '删除',
    resource: '过期文档'
  },
  {
    time: new Date(Date.now() - 1000 * 60 * 120),
    user: '赵六',
    action: '登录',
    resource: '系统'
  },
  {
    time: new Date(Date.now() - 1000 * 60 * 180),
    user: '钱七',
    action: '上传',
    resource: '数据分析图表'
  }
])

// 初始化图表
const initCharts = () => {
  if (userGrowthChartRef.value) {
    userGrowthChart = echarts.init(userGrowthChartRef.value)
    renderUserGrowthChart()
  }
  
  if (userRoleChartRef.value) {
    userRoleChart = echarts.init(userRoleChartRef.value)
    renderUserRoleChart()
  }
}

// 渲染用户增长趋势图
const renderUserGrowthChart = () => {
  if (!userGrowthChart) return
  
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: [120, 200, 150, 80, 70, 110, 130],
        type: 'line',
        smooth: true,
        areaStyle: {}
      }
    ]
  }
  
  userGrowthChart.setOption(option)
}

// 渲染用户角色分布图
const renderUserRoleChart = () => {
  if (!userRoleChart) return
  
  const option = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      top: '5%',
      left: 'center'
    },
    series: [
      {
        name: '用户角色',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: '18',
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 1048, name: '管理员' },
          { value: 735, name: '普通用户' },
          { value: 580, name: '访客' }
        ]
      }
    ]
  }
  
  userRoleChart.setOption(option)
}

// 调整图表大小
const resizeCharts = () => {
  userGrowthChart?.resize()
  userRoleChart?.resize()
}

// 组件挂载时初始化图表
onMounted(() => {
  initCharts()
  window.addEventListener('resize', resizeCharts)
})

// 组件卸载前清理图表
onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts)
  userGrowthChart?.dispose()
  userRoleChart?.dispose()
})
</script>

<style scoped lang="scss">
.dashboard {
  padding: 20px;
  
  .stats-row {
    margin-bottom: 20px;
    
    .stat-card {
      .stat-content {
        display: flex;
        align-items: center;
        
        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 20px;
          
          .el-icon {
            font-size: 30px;
            color: white;
          }
        }
        
        .bg-primary {
          background-color: #409eff;
        }
        
        .bg-success {
          background-color: #67c23a;
        }
        
        .bg-warning {
          background-color: #e6a23c;
        }
        
        .bg-danger {
          background-color: #f56c6c;
        }
        
        .stat-info {
          .stat-value {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 5px;
          }
          
          .stat-label {
            font-size: 14px;
            color: #666;
          }
        }
      }
    }
  }
  
  .charts-row {
    margin-bottom: 20px;
    
    .chart-card {
      .chart-container {
        height: 300px;
        
        .chart-wrapper {
          width: 100%;
          height: 100%;
        }
      }
    }
  }
  
  .recent-activity-row {
    .activity-card {
      .card-header {
        font-weight: bold;
      }
    }
  }
}
</style>