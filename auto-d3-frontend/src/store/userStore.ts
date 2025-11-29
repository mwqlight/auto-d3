import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'
import type { User } from '@/types/user'
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '@/api/modules/user'

// 用户状态管理
export const useUserStore = defineStore('user', () => {
  // 用户列表
  const users = ref<User[]>([])
  
  // 当前用户
  const currentUser = ref<User | null>(null)
  
  // 分页信息
  const pagination = reactive({
    page: 1,
    pageSize: 10,
    total: 0
  })
  
  // 加载状态
  const loading = ref(false)
  
  // 获取用户列表
  const fetchUsers = async (params?: any) => {
    try {
      loading.value = true
      const response = await getUsers({
        page: pagination.page,
        size: pagination.pageSize,
        ...params
      })
      
      users.value = response.data.items
      pagination.total = response.data.total
      
      return response
    } finally {
      loading.value = false
    }
  }
  
  // 获取用户详情
  const fetchUserById = async (id: number) => {
    try {
      loading.value = true
      const response = await getUserById(id)
      currentUser.value = response.data
      return response
    } finally {
      loading.value = false
    }
  }
  
  // 创建用户
  const addUser = async (userData: any) => {
    try {
      loading.value = true
      const response = await createUser(userData)
      
      // 如果当前页是最后一页且已满，则更新分页信息
      if (users.value.length >= pagination.pageSize) {
        await fetchUsers()
      } else {
        // 否则直接添加到列表开头
        users.value.unshift(response.data)
        pagination.total++
      }
      
      return response
    } finally {
      loading.value = false
    }
  }
  
  // 更新用户
  const editUser = async (id: number, userData: any) => {
    try {
      loading.value = true
      const response = await updateUser(id, userData)
      
      // 更新列表中的用户信息
      const index = users.value.findIndex(user => user.id === id)
      if (index !== -1) {
        users.value[index] = response.data
      }
      
      // 如果是当前用户，也更新当前用户信息
      if (currentUser.value && currentUser.value.id === id) {
        currentUser.value = response.data
      }
      
      return response
    } finally {
      loading.value = false
    }
  }
  
  // 删除用户
  const removeUser = async (id: number) => {
    try {
      loading.value = true
      const response = await deleteUser(id)
      
      // 从列表中移除用户
      const index = users.value.findIndex(user => user.id === id)
      if (index !== -1) {
        users.value.splice(index, 1)
        pagination.total--
      }
      
      // 如果删除的是当前用户，清空当前用户信息
      if (currentUser.value && currentUser.value.id === id) {
        currentUser.value = null
      }
      
      return response
    } finally {
      loading.value = false
    }
  }
  
  // 设置分页
  const setPage = (page: number) => {
    pagination.page = page
  }
  
  // 设置分页大小
  const setPageSize = (pageSize: number) => {
    pagination.pageSize = pageSize
  }
  
  // 重置分页
  const resetPagination = () => {
    pagination.page = 1
    pagination.pageSize = 10
    pagination.total = 0
  }
  
  // 清空用户列表
  const clearUsers = () => {
    users.value = []
    resetPagination()
  }
  
  return {
    users,
    currentUser,
    pagination,
    loading,
    fetchUsers,
    fetchUserById,
    addUser,
    editUser,
    removeUser,
    setPage,
    setPageSize,
    clearUsers
  }
})