import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { LoginRequest, RegisterRequest, AuthResponse } from '@/types/auth'
import { login, register, logout, getCurrentUser } from '@/api/modules/auth'

// 认证状态管理
export const useAuthStore = defineStore('auth', () => {
  // 认证状态
  const isAuthenticated = ref(false)
  
  // 访问令牌
  const accessToken = ref('')
  
  // 刷新令牌
  const refreshToken = ref('')
  
  // 当前用户信息
  const currentUser = ref(null)
  
  // 加载状态
  const loading = ref(false)
  
  // 错误信息
  const error = ref('')
  
  // 登录
  const loginUser = async (loginData: LoginRequest) => {
    try {
      loading.value = true
      error.value = ''
      
      const response = await login(loginData)
      const authData: AuthResponse = response.data
      
      // 保存令牌
      accessToken.value = authData.accessToken
      refreshToken.value = authData.refreshToken || ''
      
      // 保存到本地存储
      localStorage.setItem('access_token', authData.accessToken)
      if (authData.refreshToken) {
        localStorage.setItem('refresh_token', authData.refreshToken)
      }
      
      // 设置认证状态
      isAuthenticated.value = true
      
      // 获取当前用户信息
      await fetchCurrentUser()
      
      return response
    } catch (err: any) {
      error.value = err.message || '登录失败'
      throw err
    } finally {
      loading.value = false
    }
  }
  
  // 注册
  const registerUser = async (registerData: RegisterRequest) => {
    try {
      loading.value = true
      error.value = ''
      
      const response = await register(registerData)
      
      return response
    } catch (err: any) {
      error.value = err.message || '注册失败'
      throw err
    } finally {
      loading.value = false
    }
  }
  
  // 登出
  const logoutUser = async () => {
    try {
      // 调用登出接口
      await logout()
    } catch (err) {
      console.error('Logout API error:', err)
    } finally {
      // 清除本地状态
      isAuthenticated.value = false
      accessToken.value = ''
      refreshToken.value = ''
      currentUser.value = null
      
      // 清除本地存储
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
    }
  }
  
  // 刷新令牌
  const refreshAccessToken = async () => {
    try {
      if (!refreshToken.value) {
        throw new Error('No refresh token available')
      }
      
      // 这里应该调用刷新令牌的API
      // const response = await refreshToken(refreshToken.value)
      // const authData: AuthResponse = response.data
      // 
      // accessToken.value = authData.accessToken
      // refreshToken.value = authData.refreshToken || ''
      // 
      // localStorage.setItem('access_token', authData.accessToken)
      // if (authData.refreshToken) {
      //   localStorage.setItem('refresh_token', authData.refreshToken)
      // }
      
      // 暂时返回一个模拟的实现
      console.warn('Token refresh not implemented')
    } catch (err) {
      // 刷新失败，执行登出
      await logoutUser()
      throw err
    }
  }
  
  // 获取当前用户信息
  const fetchCurrentUser = async () => {
    try {
      loading.value = true
      const response = await getCurrentUser()
      currentUser.value = response.data
      return response
    } catch (err) {
      console.error('Failed to fetch current user:', err)
      throw err
    } finally {
      loading.value = false
    }
  }
  
  // 检查认证状态
  const checkAuthStatus = () => {
    const token = localStorage.getItem('access_token')
    if (token) {
      accessToken.value = token
      isAuthenticated.value = true
      
      // 获取刷新令牌
      const refresh = localStorage.getItem('refresh_token')
      if (refresh) {
        refreshToken.value = refresh
      }
      
      // 获取当前用户信息
      fetchCurrentUser()
    }
  }
  
  // 初始化
  const initialize = () => {
    checkAuthStatus()
  }
  
  return {
    isAuthenticated,
    accessToken,
    refreshToken,
    currentUser,
    loading,
    error,
    loginUser,
    registerUser,
    logoutUser,
    refreshAccessToken,
    fetchCurrentUser,
    checkAuthStatus,
    initialize
  }
})