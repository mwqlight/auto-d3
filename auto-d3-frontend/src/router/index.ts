import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import type { App } from 'vue'

// 布局组件
const Layout = () => import('@/components/layout/Layout.vue')

// 页面组件
const Dashboard = () => import('@/views/dashboard/index.vue')
const UserManagement = () => import('@/views/user/index.vue')
const Organization = () => import('@/views/organization/index.vue')
const MessageCenter = () => import('@/views/message/index.vue')
const Notification = () => import('@/views/notification/index.vue')
const SystemSettings = () => import('@/views/settings/index.vue')
const Login = () => import('@/views/auth/Login.vue')
const Register = () => import('@/views/auth/Register.vue')

// 路由配置
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: '/dashboard',
        name: 'Dashboard',
        component: Dashboard,
        meta: {
          title: '控制台',
          icon: 'House',
          affix: true
        }
      },
      {
        path: '/users',
        name: 'UserManagement',
        component: UserManagement,
        meta: {
          title: '用户管理',
          icon: 'User',
          permissions: ['user:list']
        }
      },
      {
        path: '/organization',
        name: 'Organization',
        component: Organization,
        meta: {
          title: '组织管理',
          icon: 'OfficeBuilding',
          permissions: ['org:list']
        }
      },
      {
        path: '/messages',
        name: 'MessageCenter',
        component: MessageCenter,
        meta: {
          title: '消息中心',
          icon: 'ChatLineRound',
          permissions: ['message:list']
        }
      },
      {
        path: '/notifications',
        name: 'Notification',
        component: Notification,
        meta: {
          title: '通知管理',
          icon: 'Bell',
          permissions: ['notification:list']
        }
      },
      {
        path: '/settings',
        name: 'SystemSettings',
        component: SystemSettings,
        meta: {
          title: '系统设置',
          icon: 'Setting',
          permissions: ['settings:manage']
        }
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: '登录',
      hidden: true
    }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: {
      title: '注册',
      hidden: true
    }
  },
  // 404页面
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/NotFound.vue'),
    meta: { title: '页面未找到' }
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, _from, next) => {
  // 设置页面标题
  if (to.meta && to.meta.title) {
    document.title = to.meta.title as string
  }
  
  // 检查是否需要认证
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const token = localStorage.getItem('access_token')
  
  if (requiresAuth && !token) {
    next('/login')
  } else {
    next()
  }
})

// 设置路由到应用
export const setupRouter = (app: App<Element>) => {
  app.use(router)
}

export default router