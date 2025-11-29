import request from '@/api'
import type {
  UserQueryParams,
  CreateUserRequest,
  UpdateUserRequest,
  UserResponse,
  UserDetailResponse,
  BaseResponse
} from '@/types/user'

/**
 * 用户管理 API
 */

// 获取用户列表
export const getUsers = (params?: UserQueryParams) => {
  return request.get<UserResponse>('/users', { params })
}

// 获取用户详情
export const getUserById = (id: number) => {
  return request.get<UserDetailResponse>(`/users/${id}`)
}

// 创建用户
export const createUser = (data: CreateUserRequest) => {
  return request.post<UserDetailResponse>('/users', data)
}

// 更新用户
export const updateUser = (id: number, data: UpdateUserRequest) => {
  return request.put<UserDetailResponse>(`/users/${id}`, data)
}

// 删除用户
export const deleteUser = (id: number) => {
  return request.delete<BaseResponse>(`/users/${id}`)
}

// 批量删除用户
export const batchDeleteUsers = (ids: number[]) => {
  return request.delete('/users/batch', { data: { ids } })
}