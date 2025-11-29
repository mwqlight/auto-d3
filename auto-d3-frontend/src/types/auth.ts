// 登录请求接口
export interface LoginRequest {
  username: string
  password: string
}

// 注册请求接口
export interface RegisterRequest {
  username: string
  email: string
  password: string
}

// 刷新令牌请求接口
export interface RefreshTokenRequest {
  refreshToken: string
}

// 认证响应接口
export interface AuthResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

// 当前用户信息接口
export interface CurrentUser {
  id: number
  username: string
  email: string
  role: string
}