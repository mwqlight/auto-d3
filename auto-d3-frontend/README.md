# Auto-D3 前端项目

## 项目概述

Auto-D3 是一个企业级微服务开发平台，前端基于 Vue 3 + TypeScript + Element Plus 构建，遵循 5A6S 开发规范。

## 技术栈

- Vue 3 (Composition API)
- TypeScript
- Element Plus UI 组件库
- Vue Router
- Pinia 状态管理
- Axios HTTP 客户端
- ECharts 图表库
- Vite 构建工具
- Vitest 单元测试框架
- ESLint + Prettier 代码规范

## 项目结构

```
src/
├── api/            # API接口封装
│   ├── modules/    # 按模块拆分
│   └── index.ts    # 统一出口
├── assets/         # 静态资源
├── components/     # 公共组件
├── composables/    # 组合式API
├── router/         # 路由配置
├── store/          # 状态管理
├── styles/         # 全局样式
├── types/          # TypeScript类型定义
├── utils/          # 工具函数
├── views/          # 页面视图
│   ├── auth/       # 认证模块
│   ├── dashboard/  # 仪表板
│   └── user/       # 用户管理
├── App.vue         # 根组件
└── main.ts         # 入口文件
```

## 开发规范 (5A6S)

### A1. Architecture（清晰架构）
- 前后端完全分离，前端独立部署
- 单一职责：每个组件只负责一个功能
- 依赖倒置：面向接口编程

### A2. API（统一接口规范）
- RESTful 设计原则
- 统一响应格式
- 错误码规范

### A3. Automation（自动化工程）
- Vite 构建工具
- ESLint + Prettier 代码检查
- Vitest 单元测试

### A4. Assurance（质量保障）
- 组件化开发
- TypeScript 类型检查
- 单元测试覆盖

### A5. Agility（敏捷协作）
- Git 提交规范
- 代码审查机制

### S1-S6 执行标准
- 目录结构标准
- 编码标准
- 安全标准
- 稳定性标准
- 可扩展标准
- 可持续维护标准

## 环境变量

- `.env` - 开发环境
- `.env.production` - 生产环境

## 开发命令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 运行测试
npm run test

# 运行测试并生成覆盖率报告
npm run coverage

# 运行UI模式测试
npm run test:ui

# 代码检查
npm run lint

# 代码检查并自动修复
npm run lint:fix

# 代码格式化
npm run prettier
```

## 路由配置

- `/login` - 登录页面
- `/register` - 注册页面
- `/dashboard` - 仪表板页面
- `/users` - 用户管理页面

## 状态管理

使用 Pinia 进行状态管理，主要存储用户认证信息和全局应用状态。

## 样式规范

- 使用 Element Plus 组件库
- 全局样式重置
- 组件样式隔离

## 测试规范

使用 Vitest 作为测试框架，遵循以下测试规范：

- 单元测试覆盖核心业务逻辑
- 组件测试验证 UI 交互
- API 测试验证接口正确性
- 测试覆盖率目标 ≥ 80%

测试目录结构：
```
tests/
├── unit/           # 单元测试
│   ├── components/ # 组件测试
│   ├── store/      # 状态管理测试
│   └── api/        # API测试
└── setup.ts        # 测试环境配置
```

## 安全规范

- XSS 防护
- CSRF 防护
- 敏感信息保护

## 部署说明

1. 构建生产版本：`npm run build`
2. 部署 dist 目录到 Web 服务器
3. 配置反向代理指向后端 API

## 注意事项

1. 遵循 5A6S 开发规范
2. 组件命名使用大驼峰命名法
3. 样式类名使用短横线命名法
4. 所有 API 调用通过统一封装的 api 模块
5. 类型定义放在 types 目录下