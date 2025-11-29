# User Service

## 服务概述

用户服务是 Auto-D3 微服务架构中的核心服务之一，负责用户管理、权限控制等功能，基于 Spring Boot 3 构建。

## 技术栈

- Spring Boot 3.x
- Spring Data JPA
- Spring Security
- MySQL 8.x
- Redis
- Spring Validation
- SpringDoc OpenAPI

## 功能特性

1. **用户管理**
   - 用户注册、登录
   - 用户信息查询、更新
   - 用户删除

2. **权限控制**
   - 基于角色的访问控制 (RBAC)
   - 方法级别的权限控制

3. **数据校验**
   - 请求参数校验
   - 数据完整性校验

4. **API 文档**
   - 自动生成 OpenAPI 文档
   - Swagger UI 界面

## 项目结构

```
src/main/java/com/enterprise/user/
├── config/         # 配置类
├── controller/     # 控制层
├── dto/            # 数据传输对象
│   ├── request/    # 请求DTO
│   └── response/   # 响应DTO
├── service/        # 业务逻辑
│   ├── impl/       # 实现类
│   └── UserService.java # 接口
├── repository/     # 数据访问层
├── entity/         # 实体类
├── exception/      # 全局异常处理
├── util/           # 工具类
└── UserApplication.java # 启动类
```

## 核心接口

### 用户管理接口

1. `GET /api/v1/users` - 查询用户列表
2. `GET /api/v1/users/{id}` - 根据ID获取用户信息
3. `POST /api/v1/users` - 创建用户
4. `PUT /api/v1/users/{id}` - 更新用户信息
5. `DELETE /api/v1/users/{id}` - 删除用户

## 数据库设计

### 用户表 (user)

| 字段名 | 类型 | 描述 |
|--------|------|------|
| id | BIGINT | 主键 |
| username | VARCHAR(50) | 用户名 |
| email | VARCHAR(100) | 邮箱 |
| password | VARCHAR(255) | 密码 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

## 配置说明

### application.yml

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/auto_d3_user?useUnicode=true&characterEncoding=utf8&useSSL=false
    username: root
    password: root
    driver-class-name: com.mysql.cj.jdbc.Driver
    
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
    
  redis:
    host: localhost
    port: 6379
```

## 启动方式

```bash
./mvnw spring-boot:run
```

或者

```bash
java -jar target/user-service.jar
```

## API 文档

启动服务后，访问以下地址查看 API 文档：

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

## 单元测试

使用 JUnit 5 和 Mockito 进行单元测试：

```bash
./mvnw test
```

## 部署说明

1. 构建 jar 包: `./mvnw clean package`
2. 运行 jar 包: `java -jar target/user-service.jar`
3. 配置环境变量或修改 application.yml 文件

## 注意事项

1. 首次运行会自动创建数据库表结构
2. 生产环境需要修改数据库连接配置
3. 密码字段使用 BCrypt 加密存储
4. 接口遵循 RESTful 设计规范