# Auth Service

## 服务概述

认证服务是 Auto-D3 微服务架构中的安全核心服务，负责用户认证、授权、JWT Token 管理等功能，基于 Spring Boot 3 和 Spring Security 构建。

## 技术栈

- Spring Boot 3.x
- Spring Security
- Spring Authorization Server
- JWT (JSON Web Tokens)
- Redis
- Spring Data JPA
- MySQL 8.x
- Spring Validation
- SpringDoc OpenAPI

## 功能特性

1. **用户认证**
   - 用户名密码登录
   - JWT Token 生成与验证
   - Token 刷新机制

2. **授权管理**
   - OAuth2 授权服务器
   - 权限角色管理
   - 资源服务器配置

3. **会话管理**
   - 基于 Redis 的 Token 存储
   - Token 黑名单管理
   - 会话过期处理

4. **安全防护**
   - 密码加密 (BCrypt)
   - CSRF 防护
   - CORS 配置

## 项目结构

```
src/main/java/com/enterprise/auth/
├── config/         # 安全配置类
├── controller/     # 认证控制器
├── dto/            # 数据传输对象
├── service/        # 认证业务逻辑
├── repository/     # 数据访问层
├── entity/         # 实体类
├── security/       # 安全相关组件
├── util/           # 工具类
└── AuthApplication.java # 启动类
```

## 核心接口

### 认证接口

1. `POST /api/v1/auth/login` - 用户登录，获取访问令牌
2. `POST /api/v1/auth/register` - 用户注册
3. `POST /api/v1/auth/refresh` - 刷新访问令牌
4. `POST /api/v1/auth/logout` - 用户登出

### OAuth2 授权服务器端点

1. `POST /oauth2/token` - 获取 OAuth2 Token
2. `GET /oauth2/authorize` - 授权确认页面
3. `POST /oauth2/introspect` - Token 信息检查
4. `POST /oauth2/revoke` - 撤销 Token

## 数据库设计

### 用户表 (user)

| 字段名 | 类型 | 描述 |
|--------|------|------|
| id | BIGINT | 主键 |
| username | VARCHAR(50) | 用户名 |
| email | VARCHAR(100) | 邮箱 |
| password | VARCHAR(255) | 密码 (BCrypt加密) |
| enabled | BOOLEAN | 账户是否启用 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

### 角色表 (role)

| 字段名 | 类型 | 描述 |
|--------|------|------|
| id | BIGINT | 主键 |
| name | VARCHAR(50) | 角色名称 |
| description | VARCHAR(255) | 角色描述 |

### 用户角色关联表 (user_role)

| 字段名 | 类型 | 描述 |
|--------|------|------|
| user_id | BIGINT | 用户ID |
| role_id | BIGINT | 角色ID |

## JWT 配置

### Token 结构

```json
{
  "sub": "username",
  "iat": 1620000000,
  "exp": 1620003600,
  "authorities": ["ROLE_USER", "ROLE_ADMIN"],
  "userId": 123
}
```

### 配置参数

- Token 有效期：1小时
- 刷新Token有效期：7天
- 签名算法：RS256

## 配置说明

### application.yml

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/auto_d3_auth?useUnicode=true&characterEncoding=utf8&useSSL=false
    username: root
    password: root
    driver-class-name: com.mysql.cj.jdbc.Driver
    
  redis:
    host: localhost
    port: 6379
    
  security:
    oauth2:
      authorizationserver:
        client:
          web-client:
            registration:
              client-id: web-client
              client-secret: "{noop}secret"
              client-authentication-methods:
                - client_secret_basic
              authorization-grant-types:
                - authorization_code
                - refresh_token
              redirect-uris:
                - "http://127.0.0.1:8080/login/oauth2/code/web-client"
              scopes:
                - openid
                - profile
```

## 启动方式

```bash
./mvnw spring-boot:run
```

或者

```bash
java -jar target/auth-service.jar
```

## API 文档

启动服务后，访问以下地址查看 API 文档：

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

## 安全配置

### 密码加密

使用 BCrypt 算法对用户密码进行加密存储，保证密码安全。

### Token 管理

- 访问 Token 存储在客户端 (HttpOnly Cookie 或 LocalStorage)
- 刷新 Token 存储在 HttpOnly Cookie 中，提高安全性
- Token 黑名单机制防止 Token 被盗用

### CORS 配置

```yaml
spring:
  web:
    cors:
      allowed-origins:
        - "http://localhost:3000"
      allowed-methods:
        - GET
        - POST
        - PUT
        - DELETE
```

## 单元测试

使用 JUnit 5 和 Mockito 进行单元测试：

```bash
./mvnw test
```

## 部署说明

1. 构建 jar 包: `./mvnw clean package`
2. 运行 jar 包: `java -jar target/auth-service.jar`
3. 配置环境变量或修改 application.yml 文件

## 注意事项

1. 生产环境中必须使用 HTTPS 协议
2. JWT 密钥需要妥善保管，不要泄露
3. 定期轮换 JWT 密钥
4. Redis 需要配置持久化和备份策略
5. 密码策略应该满足安全要求（长度、复杂度等）