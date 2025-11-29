// API响应基础接口
export interface ApiResponse<T> {
  code: number
  message: string
  data: T
  timestamp: number
}

// 分页响应接口
export interface PageResponse<T> {
  items: T[]
  total: number
}

// 分页参数接口
export interface PageParams {
  page: number
  size: number
}