// 用户状态枚举
export enum UserStatus {
  ACTIVE = 'ACTIVE',     // 激活
  INACTIVE = 'INACTIVE', // 禁用
  LOCKED = 'LOCKED'      // 锁定
}

// 用户角色枚举
export enum UserRole {
  ADMIN = 'ADMIN',       // 管理员
  USER = 'USER',         // 普通用户
  GUEST = 'GUEST'        // 访客
}

// 用户实体
export interface User {
  id: number
  username: string
  email: string
  status: UserStatus
  role: UserRole
  createdAt: string
  updatedAt: string
}

// 用户列表响应
export interface UserListResponse {
  items: User[]
  total: number
}

// 创建用户请求
export interface CreateUserRequest {
  username: string
  email: string
  password: string
  status?: UserStatus
  role?: UserRole
}

// 更新用户请求
export interface UpdateUserRequest {
  username?: string
  email?: string
  status?: UserStatus
  role?: UserRole
}

// 用户搜索参数
export interface UserSearchParams {
  keyword?: string
  page: number
  size: number
}

// 用户查询参数
export interface UserQueryParams extends UserSearchParams {}

// 用户响应
export interface UserResponse {
  items: User[]
  total: number
}

// 用户详情响应
export interface UserDetailResponse extends User {}

// 基础响应
export interface BaseResponse {
  code: number
  message: string
}