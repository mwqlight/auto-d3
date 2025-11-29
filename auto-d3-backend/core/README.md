# Core Module

## 模块概述

核心模块是 Auto-D3 微服务架构中的共享基础模块，包含通用的工具类、异常处理、配置类等，为所有微服务提供基础支撑。

## 技术栈

- Spring Boot 3.x
- Spring Data JPA
- Spring Validation
- Jackson
- Lombok

## 功能特性

1. **通用异常处理**
   - 全局异常处理器
   - 统一响应格式
   - 业务异常定义

2. **基础配置**
   - WebMvc 配置
   - 数据源配置
   - Jackson 序列化配置

3. **工具类**
   - JWT 工具类
   - 加密工具类
   - 日期处理工具类
   - 响应构建工具类

4. **通用 DTO**
   - 统一响应结构
   - 分页查询参数
   - 分页响应结果

## 项目结构

```
src/main/java/com/enterprise/core/
├── common/         # 通用组件
│   ├── config/     # 通用配置
│   ├── exception/  # 异常处理
│   ├── util/       # 工具类
│   └── response/   # 响应封装
├── entity/         # 基础实体类
├── repository/     # 基础数据访问层
└── service/        # 基础业务逻辑
```

## 核心组件

### 统一响应格式

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {},
  "timestamp": 1650000000000
}
```

### 异常处理

全局异常处理器 `GlobalExceptionHandler` 统一处理系统异常和业务异常，返回标准格式的错误响应。

### 工具类

1. **JWTUtil** - JWT Token 的生成和验证
2. **ResponseUtil** - 统一响应构建工具
3. **PasswordEncoderUtil** - 密码加密工具
4. **DateUtil** - 日期时间处理工具

## 配置说明

### WebMvc 配置

```java
@Configuration
public class WebMvcConfig implements WebMvcConfigurer {
    // 跨域配置
    // 拦截器配置
    // 静态资源配置
}
```

### Jackson 配置

```java
@Configuration
public class JacksonConfig {
    // 日期格式化
    // 属性命名策略
    // 序列化配置
}
```

## 依赖说明

核心模块作为其他微服务的依赖，包含以下主要依赖：

- Spring Boot Starter Web
- Spring Boot Starter Data JPA
- Spring Boot Starter Validation
- Jackson Databind
- Lombok
- JWT (Java JWT)
- MySQL Connector

## 使用方式

在其他微服务的 `pom.xml` 中添加依赖：

```xml
<dependency>
    <groupId>com.enterprise</groupId>
    <artifactId>core</artifactId>
    <version>1.0.0</version>
</dependency>
```

## 扩展说明

1. **新增工具类**：在 `util` 包下创建新的工具类，确保工具类的通用性和可复用性
2. **异常扩展**：在 `exception` 包下定义新的业务异常，继承 `BaseException`
3. **配置扩展**：在 `config` 包下添加新的配置类，注意配置的通用性
4. **DTO 扩展**：在 `response` 包下添加通用的 DTO 类

## 注意事项

1. 核心模块应该保持轻量级，避免引入过多第三方依赖
2. 工具类应该是无状态的，方法应该是静态的
3. 异常处理应该覆盖常见的业务场景
4. 配置类应该考虑不同环境的适配
5. 所有修改需要确保向后兼容性