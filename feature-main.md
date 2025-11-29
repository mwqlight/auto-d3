# 自助微服务
Auto D3

## 项目概述
开发一个**基于服务网格的微服务架构企业级开发平台**，采用 **SpringBoot 3.2 + Vue3 + TypeScript** 技术栈，实现**开箱即用**的企业级基础架构，让业务开发团队**只需关注DDD领域模型与业务逻辑**，无需关心基础设施。系统要求完整实现服务网格、认证授权、分布式事务等企业级特性，提供完整SDK与文档，确保业务模块开发效率提升50%+。

## 核心架构要求

### 1. 服务网格架构
```mermaid
graph TD
    Client[Web/APP客户端] --> APIGateway[API网关]
    APIGateway --> Istio[Istio 服务网格]
    
    Istio --> AuthCenter[认证中心]
    Istio --> UserCenter[用户中心]
    Istio --> OrgCenter[组织中心]
    Istio --> IMCenter[IM中心]
    Istio --> Notification[消息通知]
    Istio --> BizService[业务微服务1]
    Istio --> BizService2[业务微服务2]
    
    subgraph Infrastructure[基础设施]
        ConfigCenter[配置中心]
        RegistryCenter[注册中心]
        LogCenter[日志中心]
        MonitorCenter[监控中心]
        TransactionCenter[事务中心]
    end
    
    Istio --> ConfigCenter
    Istio --> RegistryCenter
    Istio --> LogCenter
    Istio --> MonitorCenter
    Istio --> TransactionCenter
```

### 2. 基础服务清单
| 服务名称 | 技术栈 | 核心职责 |
|----------|--------|----------|
| **API网关** | Spring Cloud Gateway + Istio | 路由转发、认证鉴权、限流熔断 |
| **认证中心** | Spring Authorization Server + SaToken | OAuth2.0授权、SSO单点登录 |
| **用户中心** | SpringBoot 3.2 + MyBatis-Plus | 用户管理、权限分配、个人信息 |
| **组织平台** | SpringBoot 3.2 + Neo4j | 组织架构、角色管理、数据权限 |
| **IM中心** | Netty + WebSocket + Redis | 实时消息、群组聊天、消息持久化 |
| **消息通知** | RocketMQ + WebSocket | 站内信、邮件、短信、APP推送 |
| **配置中心** | Nacos + Apollo | 动态配置、环境隔离、配置灰度 |
| **日志服务** | ELK + SkyWalking | 链路追踪、日志聚合、异常分析 |
| **监控中心** | Prometheus + Grafana | 指标监控、告警策略、仪表盘 |
| **限流服务** | Sentinel + Redis | 服务限流、熔断降级、系统保护 |
| **事务中心** | Seata + RocketMQ | 分布式事务、最终一致性 |

## 技术栈规范

### 后端技术栈
```yaml
core:
  framework: SpringBoot 3.2.4
  java: JDK 17
  architecture: DDD (领域驱动设计)
  service_mesh: Istio 1.18 + Envoy
  
infrastructure:
  registry: Nacos 2.2.3
  config: Nacos + Apollo
  gateway: Spring Cloud Gateway + Istio Ingress
  auth: 
    - Spring Authorization Server 1.2.0
    - SaToken 1.37.0 (SSO实现)
  orm: MyBatis-Plus 3.5.6
  cache: Redis 7.0 (多级缓存)
  mq: RocketMQ 5.1.0
  transaction: Seata 1.7.0
  orm_nosql: Neo4j 5.11.0 (组织架构)
  
monitoring:
  apm: SkyWalking 9.4.0
  metrics: Prometheus + Grafana
  logging: ELK Stack 8.9.0
```

### 前端技术栈
```yaml
core:
  framework: Vue3.4 + TypeScript 5.3
  build: Vite 5.0
  ui: 
    - Element Plus (管理端)
    - Naive UI (IM组件)
  
state:
  pinia: 2.1.6
  router: Vue Router 4.3.0
  
visualization:
  charts: ECharts 5.4.3
  graph: G6 4.8.13 (组织架构图)
  
communication:
  websocket: Socket.IO 4.7.2
  im_sdk: 自研统一IM SDK
```

## DDD架构实现规范

### 1. 领域分层结构
```
src/main/java/com/enterprise/
├── core/                    # 核心模块
│   ├── common/             # 通用组件
│   │   ├── exception/      # 统一异常
│   │   ├── response/       # 统一响应
│   │   └── utils/          # 工具类
│   ├── domain/             # 领域层
│   │   ├── model/          # 领域模型
│   │   ├── repository/     # 仓储接口
│   │   ├── service/        # 领域服务
│   │   └── event/          # 领域事件
│   ├── application/        # 应用层
│   │   ├── dto/            # DTO对象
│   │   ├── command/        # CQRS命令
│   │   ├── query/          # CQRS查询
│   │   └── service/        # 应用服务
│   └── infrastructure/     # 基础设施层
│       ├── persistence/    # 持久化实现
│       ├── integration/    # 外部集成
│       └── configuration/  # 配置
├── microservices/           # 微服务模块
│   ├── auth-service/       # 认证服务
│   ├── user-service/       # 用户服务
│   └── org-service/        # 组织服务
└── Application.java          # 启动类
```

### 2. DDD关键实践
- **聚合根设计**：每个业务实体必须定义聚合边界
- **领域事件**：使用Spring Event实现领域事件发布/订阅
- **CQRS模式**：读写分离，命令模型与查询模型分离
- **防腐层**：微服务间调用必须通过防腐层（Anti-Corruption Layer）
- **限界上下文**：服务间数据隔离，禁止直接访问数据库

## 核心功能实现要求

### 1. 统一认证与授权
- **OAuth2.0流程**：
  ```mermaid
  sequenceDiagram
      participant User
      participant Client
      participant AuthCenter
      participant ResourceServer
      
      User->>Client: 访问受保护资源
      Client->>AuthCenter: 重定向到登录页
      User->>AuthCenter: 输入凭证
      AuthCenter-->>Client: 授权码
      Client->>AuthCenter: 申请访问令牌
      AuthCenter-->>Client: 访问令牌+刷新令牌
      Client->>ResourceServer: 携带令牌访问资源
      ResourceServer->>AuthCenter: 验证令牌
      AuthCenter-->>ResourceServer: 令牌有效
      ResourceServer-->>Client: 返回资源
  ```
- **SSO实现**：
  - 基于SaToken实现多系统单点登录
  - 支持OAuth2.0/OpenID Connect协议
  - 提供统一登出接口，实现全系统登出

### 2. 服务网格治理
- **流量管理**：
  - 灰度发布：基于Header的流量切分
  - 金丝雀发布：自动扩缩容策略
- **服务韧性**：
  - 超时控制：默认1s，可配置
  - 重试机制：指数退避算法
  - 熔断策略：错误率>50%自动熔断

### 3. 分布式事务
- **Seata AT模式**：
  - 全局事务注解：`@GlobalTransactional`
  - TCC模式：关键业务（资金交易）
- **最终一致性**：
  - RocketMQ事务消息
  - 事务日志+定时补偿

## 业务开发体验

### 1. 业务模块开发流程
```mermaid
graph LR
    A[定义领域模型] --> B[创建聚合根]
    B --> C[实现领域服务]
    C --> D[定义应用服务]
    D --> E[配置API接口]
    E --> F[编写单元测试]
    F --> G[部署验证]
```

### 2. 开发者只需关注
```java
// 业务开发者只需编写此部分
@Component
public class OrderDomainService {
    
    @DomainService
    public Order createOrder(OrderCreateCommand command) {
        // 1. 创建聚合根
        Order order = Order.create(command);
        
        // 2. 领域规则校验
        order.validate();
        
        // 3. 发布领域事件
        domainEventPublisher.publish(new OrderCreatedEvent(order));
        
        return order;
    }
}
```

### 3. 基础设施自动注入
- 事务管理自动配置
- 分布式锁自动注入
- 服务调用自动熔断
- 日志链路自动追踪
- 权限校验自动拦截

## SDK与文档要求

### 1. 统一SDK包
```
enterprise-sdk/
├── core/                  # 核心SDK
│   ├── auth/             # 认证SDK
│   ├── feign/            # 服务调用SDK
│   ├── log/              # 日志SDK
│   └── transaction/      # 事务SDK
├── im/                   # IM SDK
├── notification/         # 通知SDK
└── spring-boot-starter/   # Spring Boot Starter
```

### 2. 关键SDK示例
```java
// 服务调用（自动熔断+降级）
@FeignClient(name = "user-service", fallback = UserClientFallback.class)
public interface UserClient {
    @GetMapping("/api/users/{id}")
    UserDTO getUserById(@PathVariable Long id);
}

// 事务管理
@GlobalTransactional
public void transferMoney(TransferCommand command) {
    // 业务逻辑
}

// IM消息发送
imService.sendMessage(
    new MessageRequest()
        .setReceiverId(userId)
        .setContent("您的订单已支付成功")
        .setType(MessageType.SYSTEM)
);
```

### 3. 文档体系
- **开发者指南**：快速开始、DDD实践、服务调用
- **API文档**：Swagger自动生成，包含认证说明
- **部署手册**：K8s Helm Chart、环境变量配置
- **故障排查**：常见问题、日志分析、链路追踪
- **安全规范**：权限设计、数据脱敏、审计日志

## 界面与用户体验

### 1. 管理后台框架
```vue
<template>
  <el-container class="layout-container">
    <!-- 顶部导航 -->
    <el-header class="header">
      <EnterpriseHeader />
    </el-header>
    
    <el-container>
      <!-- 侧边菜单 -->
      <el-aside width="200px">
        <EnterpriseMenu />
      </el-aside>
      
      <!-- 主内容区 -->
      <el-main>
        <router-view v-slot="{ Component }">
          <keep-alive>
            <component :is="Component" v-if="$route.meta.keepAlive" />
          </keep-alive>
          <component :is="Component" v-if="!$route.meta.keepAlive" />
        </router-view>
      </el-main>
    </el-container>
    
    <!-- 全局通知 -->
    <EnterpriseNotification />
    
    <!-- IM浮窗 -->
    <IMChatPanel />
  </el-container>
</template>
```

### 2. 关键界面
- **统一登录页**：支持账号/手机/第三方登录
- **工作台**：待办事项、快捷入口、数据概览
- **组织架构图**：可视化拖拽管理
- **权限管理**：RBAC+数据权限可视化配置
- **监控大盘**：服务健康度、QPS、错误率实时监控

## 部署与运维

### 1. 一键部署脚本
```bash
#!/bin/bash
# 部署所有基础服务
./deploy.sh --env=production --services=all

# 部署单个业务服务
./deploy.sh --service=order-service --version=1.2.0
```

### 2. 监控告警
- **核心指标**：
  - 服务健康度
  - 接口响应时间P99
  - 错误率
  - 线程池使用率
- **告警策略**：
  - 企业微信/钉钉通知
  - 电话告警（P0级故障）

## 交付标准

### 1. 代码质量
- 单元测试覆盖率≥85%
- 零严重级别Sonar问题
- 代码注释率≥30%

### 2. 文档完整性
- 架构设计文档
- API接口文档
- SDK使用手册
- 部署运维手册
- 业务开发指南

### 3. 验收标准
- 本地环境5分钟内启动完整系统
- 业务模块开发无需关注基础设施
- 所有服务通过混沌工程测试
- 支持千人级在线压力测试

## 特别强调
1. **开箱即用**：业务开发团队只需编写业务代码，基础设施自动配置
2. **DDD优先**：所有业务模块必须遵循领域驱动设计原则
3. **安全内建**：所有服务默认开启安全防护，无硬编码密码/密钥
4. **可观测性**：全链路监控，秒级故障定位
5. **弹性设计**：自动扩缩容，故障自愈
6. **开发者体验**：提供代码生成器、调试工具、热部署支持
7. **合规性**：满足金融级数据安全与隐私保护要求

> **最终目标**：交付一个企业级微服务开发平台，让业务开发者只需关注"**做什么**"（业务需求），无需关心"**怎么做**"（技术实现），新业务模块开发效率提升50%+，系统可用性达到99.99%。提供完整SDK、文档和示例代码，确保团队能够快速上手，直接进入业务价值创造阶段。
