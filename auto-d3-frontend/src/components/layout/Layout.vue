<template>
  <el-container class="layout-container">
    <!-- 侧边栏 -->
    <el-aside width="200px" class="sidebar-container">
      <div class="logo-container">
        <h1 class="logo-title">Auto-D3</h1>
      </div>
      <el-menu
        :default-active="activeMenu"
        class="sidebar-menu"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
        unique-opened
        router
      >
        <template v-for="route in routes" :key="route.path">
          <el-sub-menu
            v-if="route.children && route.children.length > 0"
            :index="route.path"
          >
            <template #title>
              <el-icon v-if="route.meta && route.meta.icon">
                <component :is="route.meta.icon" />
              </el-icon>
              <span>{{ route.meta?.title }}</span>
            </template>
            <el-menu-item
              v-for="child in route.children"
              :key="child.path"
              :index="child.path"
              v-show="!child.meta?.hidden"
            >
              <el-icon v-if="child.meta && child.meta.icon">
                <component :is="child.meta.icon" />
              </el-icon>
              <template #title>{{ child.meta?.title }}</template>
            </el-menu-item>
          </el-sub-menu>
          <el-menu-item
            v-else-if="!route.meta?.hidden"
            :index="route.path"
          >
            <el-icon v-if="route.meta && route.meta.icon">
              <component :is="route.meta.icon" />
            </el-icon>
            <template #title>{{ route.meta?.title }}</template>
          </el-menu-item>
        </template>
      </el-menu>
    </el-aside>

    <!-- 主体区域 -->
    <el-container>
      <!-- 头部 -->
      <el-header class="header-container">
        <div class="navbar">
          <el-breadcrumb separator="/">
      <el-breadcrumb-item 
        v-for="(item, index) in breadcrumbs" 
        :key="index"
        :to="item.path"
      >
        {{ item.meta?.title || '' }}
      </el-breadcrumb-item>
    </el-breadcrumb>
          <div class="right-menu">
            <el-dropdown>
              <span class="dropdown-link">
                <el-avatar :size="30" src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png" />
                <span class="username">管理员</span>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="handleProfile">
                    <el-icon><User /></el-icon>
                    个人中心
                  </el-dropdown-item>
                  <el-dropdown-item @click="handleLogout">
                    <el-icon><SwitchButton /></el-icon>
                    退出登录
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </div>
      </el-header>

      <!-- 主内容区 -->
      <el-main class="main-container">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { routes } from '@/router'
import { ElMessageBox } from 'element-plus'
import {
  User,
  SwitchButton
} from '@element-plus/icons-vue'

// 路由实例
const router = useRouter()
const route = useRoute()

// 当前激活的菜单
const activeMenu = computed(() => {
  const { meta, path } = route
  // if set path, the sidebar will highlight the path you set
  if (meta.activeMenu) {
    return meta.activeMenu as string
  }
  return path
})

// 面包屑导航
const breadcrumbs = computed(() => {
  const matched = route.matched.filter(item => item.meta && item.meta.title)
  // 添加首页
  if (matched.length > 0 && matched[0].path !== '/') {
    matched.unshift({ path: '/', meta: { title: '首页' } } as any)
  }
  return matched
})

// 处理退出登录
const handleLogout = async () => {
  try {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    // 清除本地存储的token
    localStorage.removeItem('access_token')
    
    // 跳转到登录页
    router.push('/login')
  } catch {
    // 取消退出
  }
}

// 处理个人中心
const handleProfile = () => {
  console.log('跳转到个人中心')
}
</script>

<style scoped lang="scss">
.layout-container {
  height: 100vh;
  
  .sidebar-container {
    background-color: #304156;
    transition: width 0.28s;
    
    .logo-container {
      height: 50px;
      line-height: 50px;
      text-align: center;
      background-color: #2b2f3a;
      
      .logo-title {
        color: #fff;
        font-size: 16px;
        font-weight: bold;
        margin: 0;
      }
    }
    
    .sidebar-menu {
      border: none;
      height: calc(100% - 50px);
    }
  }
  
  .header-container {
    padding: 0;
    box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
    background-color: #fff;
    
    .navbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 100%;
      padding: 0 20px;
      
      .right-menu {
        display: flex;
        align-items: center;
        
        .dropdown-link {
          display: flex;
          align-items: center;
          cursor: pointer;
          
          .username {
            margin-left: 10px;
            font-size: 14px;
          }
        }
      }
    }
  }
  
  .main-container {
    padding: 20px;
    background-color: #f0f2f5;
  }
}
</style>