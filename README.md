# OrderX 分布式订单支付系统

基于 Spring Cloud 微服务架构的分布式订单支付电商系统，涵盖用户、商品、库存、订单、支付、钱包、优惠券等核心业务模块。

## 技术栈

### 后端

| 技术 | 版本 | 说明 |
|------|------|------|
| Java | 17 | 基础运行环境 |
| Spring Boot | 3.2.7 | 微服务基础框架 |
| Spring Cloud | 2023.0.2 | 微服务治理 |
| Spring Cloud Alibaba | 2023.0.1.2 | 阿里巴巴微服务组件 |
| Spring Cloud Gateway | — | API 网关，统一入口 |
| Nacos | 2.3.2 | 服务注册发现 & 配置中心 |
| Sentinel | — | 流量控制 & 熔断降级 |
| Seata | 1.8.0 | 分布式事务 |
| MyBatis-Plus | 3.5.7 | ORM 框架 |
| MySQL | 8.0.36 | 关系型数据库 |
| Redis | 7.2.5 | 缓存 & 分布式锁 |
| Redisson | 3.27.0 | Redis 分布式客户端 |
| Resilience4j | 2.2.0 | 容错 & 限流 |
| Knife4j | 4.4.0 | API 文档 (Swagger 增强) |
| JJWT | 0.12.3 | JWT 令牌认证 |
| Micrometer + Prometheus | 1.12.5 | 监控指标采集 |
| Arthas | 3.6.7 | Java 诊断工具 |

### 前端

| 技术 | 版本 | 说明 |
|------|------|------|
| React | 18.2.0 | UI 框架 |
| TypeScript | 5.3.3 | 类型安全 |
| Vite | 5.0.8 | 构建工具 |
| Ant Design | 5.12.8 | UI 组件库 |
| React Router | 6.21.0 | 前端路由 |
| TanStack Query | 5.17.0 | 服务端状态管理 |
| Zustand | 4.4.7 | 客户端状态管理 |
| Axios | 1.6.2 | HTTP 客户端 |
| Tailwind CSS | 3.4.0 | 原子化 CSS |

## 项目结构

```
OrderX分布式订单支付系统/
├── orderx-parent/                    # 父工程 (Maven Parent POM)
├── orderx-common/                    # 公共模块 (工具类、异常、响应封装)
├── orderx-gateway/                   # API 网关 (Spring Cloud Gateway)
├── orderx-user-service/              # 用户服务
├── orderx-product-service/           # 商品服务
├── orderx-stock-service/             # 库存服务
├── orderx-order-service/             # 订单服务
├── orderx-pay-service/               # 支付服务
├── orderx-marketing-service/         # 营销/优惠券服务
├── orderx-wallet-service/            # 钱包服务
├── orderx-web/                       # 前端 (React + Vite)
├── all_tables.sql                    # 全量数据库建表脚本
├── docker-compose.yml                # Docker 编排文件
└── README.md                         # 项目文档
```

## 微服务架构

### 服务端口分配

| 服务名称 | 端口 | 说明 |
|----------|------|------|
| orderx-gateway | 8080 | API 网关统一入口 |
| orderx-user-service | 8081 | 用户注册/登录/信息管理 |
| orderx-product-service | 8083 | 商品 CRUD/分类/搜索 |
| orderx-order-service | 8084 | 订单创建/查询/状态管理 |
| orderx-pay-service | 8085 | 支付流水管理 |
| orderx-marketing-service | 8086 | 优惠券模板/领取/使用 |
| orderx-wallet-service | 8087 | 钱包余额/充值/扣款 |
| orderx-stock-service | 8088 | 库存扣减/锁定/释放 |
| orderx-web | 3001 | 前端 SPA 应用 |

### 架构图

```
┌──────────────────────────────────────────────────┐
│                    客户端 (Browser)                │
│                  http://localhost:3001             │
└──────────────────────┬───────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────┐
│              orderx-web (React SPA)                │
│            Vite Dev Server :3001                   │
└──────────────────────┬───────────────────────────┘
                       │ HTTP / Axios
                       ▼
┌──────────────────────────────────────────────────┐
│           orderx-gateway (:8080)                   │
│         Spring Cloud Gateway + Sentinel           │
└────┬──────┬──────┬──────┬──────┬──────┬─────┬────┘
     │      │      │      │      │      │     │
     ▼      ▼      ▼      ▼      ▼      ▼     ▼
┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐
│user│ │prod│ │stock│ │order│ │pay │ │markt│ │wallt│
│:8081│ │:8083│ │:8088│ │:8084│ │:8085│ │:8086│ │:8087│
└──┬─┘ └──┬─┘ └──┬─┘ └──┬─┘ └──┬─┘ └──┬─┘ └──┬─┘
   │      │      │      │      │      │      │
   └──────┴──────┴──────┴──────┴──────┴──────┘
                     │
         ┌───────────┼───────────┐
         ▼           ▼           ▼
   ┌─────────┐ ┌─────────┐ ┌─────────┐
   │  MySQL  │ │  Redis  │ │  Nacos  │
   │ :3306   │ │ :6379   │ │ :8848   │
   └─────────┘ └─────────┘ └─────────┘
```

### 核心业务流程

- **用户注册/登录** → user-service 生成 JWT Token → 前端存储
- **商品浏览** → product-service 从 MySQL + Redis 缓存返回商品列表
- **下单** → order-service 调用 stock-service 锁定库存 → 创建订单
- **支付** → pay-service 创建支付单 → wallet-service 扣减余额 → 更新订单状态
- **优惠券** → marketing-service 管理模板 → user-service 管理用户持有优惠券
- **库存管理** → stock-service 使用 Redis 分布式锁保证并发安全

## 快速开始

### 环境要求

- JDK 17+
- Maven 3.8+
- Node.js 18+
- MySQL 8.0+
- Redis 7.x
- Nacos 2.3.2 (可选，开发模式下不启用)

### 1. 数据库初始化

```bash
mysql -u root -p < all_tables.sql
```

### 2. 构建公共模块

```bash
cd orderx-common
mvn clean install -DskipTests
```

### 3. 构建所有微服务

```bash
cd orderx-parent
mvn clean package -DskipTests
```

### 4. 启动基础设施

确保 MySQL 和 Redis 已启动：

```bash
# Windows
redis-server.exe

# Linux/Mac
redis-server
```

### 5. 启动微服务

按以下顺序启动各服务：

```bash
# 1. 用户服务
java -jar orderx-user-service/target/orderx-user-service-1.0.0-SNAPSHOT.jar

# 2. 商品服务
java -jar orderx-product-service/target/orderx-product-service-1.0.0-SNAPSHOT.jar

# 3. 库存服务
java -jar orderx-stock-service/target/orderx-stock-service-1.0.0-SNAPSHOT.jar

# 4. 订单服务
java -jar orderx-order-service/target/orderx-order-service-1.0.0-SNAPSHOT.jar

# 5. 支付服务
java -jar orderx-pay-service/target/orderx-pay-service-1.0.0-SNAPSHOT.jar

# 6. 营销服务
java -jar orderx-marketing-service/target/orderx-marketing-service-1.0.0-SNAPSHOT.jar

# 7. 钱包服务
java -jar orderx-wallet-service/target/orderx-wallet-service-1.0.0-SNAPSHOT.jar

# 8. API 网关 (最后启动)
java -jar orderx-gateway/target/orderx-gateway-1.0.0-SNAPSHOT.jar
```

带参数启动示例（自定义 Redis）：

```bash
java -jar orderx-product-service/target/orderx-product-service-1.0.0-SNAPSHOT.jar \
  --spring.profiles.active=dev \
  --spring.data.redis.host=localhost \
  --spring.data.redis.password=
```

### 6. 启动前端

```bash
cd orderx-web
npm install
npm run dev
```

访问 http://localhost:3001

### 7. 验证服务

```bash
# 通过网关访问用户接口
curl http://localhost:8080/api/user/users

# 通过网关访问商品接口
curl http://localhost:8080/api/product/products
```

## API 文档

启动服务后，可通过 Knife4j 查看 API 文档：

| 服务 | Swagger 文档地址 |
|------|-----------------|
| 用户服务 | http://localhost:8081/swagger-ui.html |
| 商品服务 | http://localhost:8083/swagger-ui.html |
| 库存服务 | http://localhost:8088/swagger-ui.html |
| 订单服务 | http://localhost:8084/swagger-ui.html |
| 支付服务 | http://localhost:8085/swagger-ui.html |
| 营销服务 | http://localhost:8086/swagger-ui.html |
| 钱包服务 | http://localhost:8087/swagger-ui.html |

## 配置说明

### 应用配置

所有服务使用 `application-dev.yml` 作为开发环境配置，通过 `spring.profiles.active=dev` 激活。

### 主要配置项

```yaml
# 数据库
spring.datasource.url: jdbc:mysql://<host>:3306/orderx_db
spring.datasource.username: root
spring.datasource.password: your_password

# Redis
spring.data.redis.host: <redis_host>
spring.data.redis.port: 6379
spring.data.redis.password: your_password

# Nacos（开发模式默认关闭）
spring.cloud.nacos.discovery.enabled: false
spring.cloud.nacos.config.enabled: false
```

### 网关路由

所有前端请求统一通过 `orderx-gateway (8080)` 转发，路由规则定义在网关的 `application-dev.yml` 中。

## 监控

### Prometheus Metrics

各服务暴露 `/actuator/prometheus` 端点：

```
http://localhost:8081/actuator/prometheus
http://localhost:8083/actuator/prometheus
...
```

### Arthas 诊断

各服务分配独立 Arthas 端口用于在线诊断：

| 服务 | Telnet 端口 | HTTP 端口 |
|------|------------|----------|
| user-service | 3659 | 8564 |
| product-service | 3660 | 8565 |
| order-service | 3661 | 8566 |
| pay-service | 3662 | 8567 |
| stock-service | 3661 | 8566 |
| wallet-service | 3659 | 8564 |

## 高并发设计

### 库存扣减

- 使用 Redis 分布式锁 (Redisson) 保证库存扣减原子性
- Lua 脚本实现库存预检和批量扣减
- 库存预热到 Redis 缓存，减少数据库压力

### 缓存策略

- 商品数据：Redis 缓存 + Caffeine 本地缓存（两级缓存）
- 热点数据：标记为 HotProduct，优先从缓存读取
- 缓存更新：采用 Cache-Aside 模式，更新数据库时主动失效缓存

### 流量控制

- Sentinel 网关层限流：QPS 阈值控制，热点参数限流
- Resilience4j 服务层熔断：异常比例熔断，慢调用熔断
- Redis 分布式锁防超卖

## Docker 部署

使用 Docker Compose 一键部署（需要先构建 JAR 包）：

```bash
docker-compose up -d
```

具体配置见 `docker-compose.yml`。

## 开发指南

### 添加新服务

1. 在根目录创建新 Maven 模块
2. 在 `orderx-parent/pom.xml` 的 `<modules>` 中添加
3. 在网关 `application-dev.yml` 中添加路由规则
4. 前端在 `orderx-web/src/api/` 中添加 API 封装

### 代码规范

- 后端遵循阿里巴巴 Java 开发手册
- 前端使用 ESLint + Prettier 进行代码格式化
- 提交前运行 `npm run lint` 和 `npm run format`

## License

MIT