import request from '@/api'
import type { LoginRequest, RegisterRequest, AuthResponse } from '@/types/auth'

/**
 * 认证相关 API
 */

// 用户登录
export const login = (data: LoginRequest) => {
  return request.post<AuthResponse>('/auth/login', data)
}

// 用户注册
export const register = (data: RegisterRequest) => {
  return request.post<AuthResponse>('/auth/register', data)
}

// 刷新令牌
export const refreshToken = (refreshToken: string) => {
  return request.post<AuthResponse>('/auth/refresh', { refreshToken })
}

// 用户登出
export const logout = () => {
  return request.post('/auth/logout')
}

// 获取当前用户信息
export const getCurrentUser = () => {
  return request.get('/auth/me')
}