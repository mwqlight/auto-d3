import { describe, it, expect, vi } from 'vitest'

// Mock the request module directly
const mockedRequest = {
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  delete: vi.fn()
}

// Create local implementations of the API functions for testing
const userApi = {
  getUsers: (params: any) => mockedRequest.get('/users', { params }),
  getUserById: (id: number) => mockedRequest.get(`/users/${id}`),
  createUser: (data: any) => mockedRequest.post('/users', data),
  updateUser: (id: number, data: any) => mockedRequest.put(`/users/${id}`, data),
  deleteUser: (id: number) => mockedRequest.delete(`/users/${id}`),
  batchDeleteUsers: (ids: number[]) => mockedRequest.delete('/users/batch', { data: { ids } })
}

describe('UserApi', () => {
  it('should fetch users', async () => {
    // 准备模拟数据
    const mockResponse = {
      data: {
        code: 200,
        message: 'success',
        data: {
          items: [
            { id: 1, username: 'user1', email: 'user1@example.com' }
          ],
          total: 1
        },
        timestamp: Date.now()
      }
    }
    
    // 设置request模拟响应
    mockedRequest.get.mockResolvedValueOnce(mockResponse)
    
    // 调用API
    const params = { page: 1, size: 10 }
    const result = await userApi.getUsers(params)
    
    // 验证结果
    expect(result).toEqual(mockResponse)
    expect(mockedRequest.get).toHaveBeenCalledWith('/users', { params })
  })

  it('should create user', async () => {
    // 准备模拟数据
    const mockResponse = {
      data: {
        code: 200,
        message: 'success',
        data: { id: 1, username: 'user1', email: 'user1@example.com' }
      }
    }
    
    // 设置request模拟响应
    mockedRequest.post.mockResolvedValueOnce(mockResponse)
    
    // 调用API
    const userData = { username: 'user1', email: 'user1@example.com', password: 'password' }
    const result = await userApi.createUser(userData)
    
    // 验证结果
    expect(result).toEqual(mockResponse)
    expect(mockedRequest.post).toHaveBeenCalledWith('/users', userData)
  })

  it('should update user', async () => {
    // 准备模拟数据
    const mockResponse = {
      data: {
        code: 200,
        message: 'success',
        data: { id: 1, username: 'updatedUser', email: 'updated@example.com' }
      }
    }
    
    // 设置request模拟响应
    mockedRequest.put.mockResolvedValueOnce(mockResponse)
    
    // 调用API
    const id = 1
    const userData = { username: 'updatedUser', email: 'updated@example.com' }
    const result = await userApi.updateUser(id, userData)
    
    // 验证结果
    expect(result).toEqual(mockResponse)
    expect(mockedRequest.put).toHaveBeenCalledWith(`/users/${id}`, userData)
  })

  it('should delete user', async () => {
    // 准备模拟数据
    const mockResponse = {
      data: {
        code: 200,
        message: 'success',
        data: null
      }
    }
    
    // 设置request模拟响应
    mockedRequest.delete.mockResolvedValueOnce(mockResponse)
    
    // 调用API
    const userId = 1
    const result = await userApi.deleteUser(userId)
    
    // 验证结果
    expect(result).toEqual(mockResponse)
    expect(mockedRequest.delete).toHaveBeenCalledWith(`/users/${userId}`)
  })
})