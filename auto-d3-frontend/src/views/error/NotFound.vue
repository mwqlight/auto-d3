<template>
  <div class="not-found">
    <div class="not-found-container">
      <div class="not-found-content">
        <div class="error-code">404</div>
        <div class="error-title">页面未找到</div>
        <div class="error-description">
          抱歉，您访问的页面不存在或已被删除
        </div>
        <div class="error-actions">
          <el-button type="primary" @click="goHome">返回首页</el-button>
          <el-button @click="goBack">返回上一页</el-button>
        </div>
      </div>
      <div class="not-found-image">
        <img src="@/assets/images/404.svg" alt="404" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}

const goBack = () => {
  router.go(-1)
}
</script>

<style scoped lang="scss">
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f0f2f5;
  
  .not-found-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 800px;
    padding: 40px;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    
    .not-found-content {
      flex: 1;
      padding-right: 40px;
      
      .error-code {
        font-size: 72px;
        font-weight: bold;
        color: #409eff;
        margin-bottom: 20px;
      }
      
      .error-title {
        font-size: 32px;
        font-weight: bold;
        color: #333;
        margin-bottom: 20px;
      }
      
      .error-description {
        font-size: 16px;
        color: #666;
        margin-bottom: 30px;
      }
      
      .error-actions {
        display: flex;
        gap: 15px;
      }
    }
    
    .not-found-image {
      flex: 1;
      text-align: center;
      
      img {
        max-width: 100%;
        height: auto;
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .not-found {
    padding: 20px;
    
    .not-found-container {
      flex-direction: column;
      width: 100%;
      padding: 20px;
      
      .not-found-content {
        padding-right: 0;
        margin-bottom: 30px;
        text-align: center;
      }
      
      .not-found-image {
        display: none;
      }
    }
  }
}
</style>