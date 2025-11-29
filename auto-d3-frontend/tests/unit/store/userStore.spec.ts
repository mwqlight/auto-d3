import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach } from 'vitest'
import { useUserStore } from '@/store/userStore'

describe('UserStore', () => {
  beforeEach(() => {
    // 创建新的pinia实例
    setActivePinia(createPinia())
  })

  it('should initialize with default values', () => {
    const store = useUserStore()
    
    expect(store.users).toEqual([])
    expect(store.currentUser).toBeNull()
    expect(store.pagination.page).toBe(1)
    expect(store.pagination.pageSize).toBe(10)
    expect(store.pagination.total).toBe(0)
    expect(store.loading).toBe(false)
  })

  it('should set page', () => {
    const store = useUserStore()
    const page = 2
    
    store.setPage(page)
    
    expect(store.pagination.page).toBe(page)
  })

  it('should set page size', () => {
    const store = useUserStore()
    const pageSize = 20
    
    store.setPageSize(pageSize)
    
    expect(store.pagination.pageSize).toBe(pageSize)
  })
})