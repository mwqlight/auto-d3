# Auto D3 - 企业级微服务开发平台

## 项目概述

Auto D3是一个基于服务网格的微服务架构企业级开发平台，采用 **SpringBoot 3.2 + Vue3 + TypeScript** 技术栈，实现**开箱即用**的企业级基础架构，让业务开发团队**只需关注DDD领域模型与业务逻辑**，无需关心基础设施。

## 技术栈

### 后端技术栈
- 核心框架：SpringBoot 3.2.4
- Java版本：JDK 17
- 架构模式：DDD (领域驱动设计)
- 服务网格：Istio 1.18 + Envoy
- 注册中心：Nacos 2.2.3
- 配置中心：Nacos + Apollo
- 网关：Spring Cloud Gateway + Istio Ingress
- 认证授权：Spring Authorization Server 1.2.0 + SaToken 1.37.0
- ORM框架：MyBatis-Plus 3.5.6
- 缓存：Redis 7.0 (多级缓存)
- 消息队列：RocketMQ 5.1.0
- 分布式事务：Seata 1.7.0
- 图数据库：Neo4j 5.11.0 (组织架构)
- 监控APM：SkyWalking 9.4.0
- 指标监控：Prometheus + Grafana
- 日志系统：ELK Stack 8.9.0

### 前端技术栈
- 核心框架：Vue3.4 + TypeScript 5.3
- 构建工具：Vite 5.0
- UI组件库：Element Plus (管理端) + Naive UI (IM组件)
- 状态管理：Pinia 2.1.6
- 路由：Vue Router 4.3.0
- 图表可视化：ECharts 5.4.3 + G6 4.8.13 (组织架构图)
- 通信：Socket.IO 4.7.2

## 项目结构

```
auto-d3/
├── auto-d3-backend/        # 后端项目
│   ├── core/              # 核心模块
│   │   ├── common/        # 通用组件
│   │   ├── domain/        # 领域层
│   │   ├── application/   # 应用层
│   │   └── infrastructure/# 基础设施层
│   └── microservices/     # 微服务模块
│       ├── auth-service/  # 认证服务
│       ├── user-service/  # 用户服务
│       ├── org-service/   # 组织服务
│       ├── im-service/    # IM服务
│       └── notification-service/ # 通知服务
├── auto-d3-frontend/      # 前端项目
│   ├── src/
│   │   ├── api/           # API接口封装
│   │   ├── assets/        # 静态资源
│   │   ├── components/    # 公共组件
│   │   ├── composables/   # 组合式API
│   │   ├── router/        # 路由配置
│   │   ├── store/         # 状态管理
│   │   ├── styles/        # 全局样式
│   │   ├── types/         # TypeScript类型定义
│   │   ├── utils/         # 工具函数
│   │   └── views/         # 页面视图
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
├── feature-main.md        # 项目需求文档
└── README.md
```

## 核心特性

1. **开箱即用**：业务开发团队只需编写业务代码，基础设施自动配置
2. **DDD优先**：所有业务模块遵循领域驱动设计原则
3. **安全内建**：所有服务默认开启安全防护，无硬编码密码/密钥
4. **可观测性**：全链路监控，秒级故障定位
5. **弹性设计**：自动扩缩容，故障自愈
6. **开发者体验**：提供代码生成器、调试工具、热部署支持

## 快速开始

### 后端服务启动
```bash
cd auto-d3-backend
mvn clean install
# 启动各微服务模块
```

### 前端开发
```bash
cd auto-d3-frontend
npm install
npm run dev
```

## 文档体系

- 开发者指南：快速开始、DDD实践、服务调用
- API文档：Swagger自动生成，包含认证说明
- 部署手册：K8s Helm Chart、环境变量配置
- 故障排查：常见问题、日志分析、链路追踪
- 安全规范：权限设计、数据脱敏、审计日志

## 交付标准

- 代码质量：单元测试覆盖率≥85%，零严重级别Sonar问题，代码注释率≥30%
- 文档完整性：包含架构设计文档、API接口文档、SDK使用手册等
- 验收标准：本地环境5分钟内启动完整系统，支持千人级在线压力测试

---
> **最终目标**：交付一个企业级微服务开发平台，让业务开发者只需关注"**做什么**"（业务需求），无需关心"**怎么做**"（技术实现），新业务模块开发效率提升50%+，系统可用性达到99.99%。