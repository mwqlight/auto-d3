import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  test: {
    // 启用全局测试环境
    globals: true,
    // 使用jsdom环境
    environment: 'jsdom',
    // 匹配测试文件
    include: ['**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    // 排除文件
    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      '**/cypress/**',
      '**/.{idea,git,cache,output,temp}/**'
    ],
    // 覆盖率配置
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/**',
        'dist/**',
        '**/*.d.ts',
        '**/vitest.config.*',
        '**/.{idea,git,cache,output,temp}/**',
        'src/types/**',
        'src/main.ts',
        'src/router/index.ts'
      ]
    },
    // 设置测试环境变量
    setupFiles: ['./tests/setup.ts']
  }
})