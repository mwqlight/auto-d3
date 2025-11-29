# Gateway Service

## 服务概述

网关服务是 Auto-D3 微服务架构中的 API 网关，基于 Spring Cloud Gateway 构建，负责请求路由、认证鉴权、限流熔断等功能。

## 技术栈

- Spring Boot 3.x
- Spring Cloud Gateway
- Spring Boot Actuator
- Spring Security (可选)

## 功能特性

1. **路由转发**
   - 将请求路由到相应的微服务
   - 支持路径重写

2. **认证鉴权**
   - JWT Token 验证
   - 权限检查

3. **限流熔断**
   - 请求限流
   - 服务熔断

4. **监控指标**
   - 健康检查
   - 性能监控

## 配置说明

### application.yml

```yaml
server:
  port: 8080

spring:
  application:
    name: gateway-service
    
  cloud:
    gateway:
      routes:
        - id: user-service
          uri: lb://user-service
          predicates:
            - Path=/api/v1/users/**
          filters:
            - StripPrefix=2
            
        - id: auth-service
          uri: lb://auth-service
          predicates:
            - Path=/api/v1/auth/**
          filters:
            - StripPrefix=2
```

## 路由规则

1. `/api/v1/users/**` -> user-service
2. `/api/v1/auth/**` -> auth-service

## 过滤器

### GlobalFilter

全局过滤器，用于记录请求日志、认证鉴权等。

## 启动方式

```bash
./mvnw spring-boot:run
```

或者

```bash
java -jar target/gateway-service.jar
```

## 端点监控

- 健康检查: `/actuator/health`
- 配置信息: `/actuator/configprops`
- 环境信息: `/actuator/env`

## 部署说明

1. 构建 jar 包: `./mvnw clean package`
2. 运行 jar 包: `java -jar target/gateway-service.jar`
3. 配置反向代理 (Nginx) 指向网关端口

## 注意事项

1. 网关服务需要注册到服务发现组件 (如 Eureka/Nacos)
2. 确保各微服务正常运行并注册到服务发现组件
3. 配置正确的路由规则和过滤器