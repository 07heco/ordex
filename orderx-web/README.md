# OrderX 前端系统

基于 React 18 + TypeScript + Ant Design 5 的电商订单支付前端系统。

## 技术栈

| 技术 | 版本 | 描述 |
|------|------|------|
| React | 18.2.0 | 前端框架 |
| TypeScript | 5.3.3 | 类型系统 |
| Ant Design | 5.12.8 | UI 组件库 |
| React Router | 6.21.0 | 路由管理 |
| Axios | 1.6.2 | HTTP 请求 |
| Zustand | 4.4.7 | 状态管理 |
| Vite | 5.0.8 | 构建工具 |
| TailwindCSS | 3.4.0 | 样式框架 |
| React Query | 5.17.0 | 数据请求缓存 |

## 项目结构

```
orderx-web/
├── public/                 # 静态资源
├── src/
│   ├── api/               # API 接口
│   │   ├── user.ts        # 用户接口
│   │   ├── product.ts     # 商品接口
│   │   ├── order.ts       # 订单接口
│   │   ├── pay.ts         # 支付接口
│   │   ├── stock.ts       # 库存接口
│   │   └── coupon.ts      # 优惠券接口
│   ├── components/        # 组件
│   │   ├── Layout/        # 布局组件
│   │   ├── Common/        # 公共组件
│   │   ├── Product/       # 商品组件
│   │   ├── Cart/          # 购物车组件
│   │   ├── Order/         # 订单组件
│   │   └── Coupon/        # 优惠券组件
│   ├── pages/             # 页面
│   │   ├── Home.tsx       # 首页
│   │   ├── Login.tsx      # 登录页
│   │   ├── Register.tsx   # 注册页
│   │   ├── ProductDetail.tsx # 商品详情
│   │   ├── Cart.tsx       # 购物车
│   │   ├── OrderList.tsx  # 订单列表
│   │   ├── OrderDetail.tsx # 订单详情
│   │   ├── Pay.tsx        # 支付页
│   │   ├── PayResult.tsx  # 支付结果
│   │   ├── Coupon.tsx     # 优惠券
│   │   ├── UserCenter.tsx # 用户中心
│   │   └── Profile.tsx    # 个人信息
│   ├── router/            # 路由配置
│   ├── store/             # 状态管理
│   ├── types/             # 类型定义
│   ├── utils/             # 工具函数
│   ├── App.tsx            # 根组件
│   └── main.tsx           # 入口文件
├── index.html             # HTML 模板
├── package.json           # 依赖配置
├── vite.config.ts         # Vite 配置
├── tsconfig.json          # TypeScript 配置
├── tailwind.config.js     # TailwindCSS 配置
└── .eslintrc.cjs          # ESLint 配置
```

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装依赖

```bash
cd orderx-web
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 生产构建

```bash
npm run build
```

### 代码检查

```bash
npm run lint
```

## 功能模块

### 用户认证
- 用户注册
- 用户登录
- JWT Token 认证
- 登录状态持久化

### 商品模块
- 商品列表展示
- 商品详情
- 商品搜索
- 分类筛选
- 品牌筛选

### 购物车
- 添加商品
- 修改数量
- 删除商品
- 价格计算

### 订单管理
- 创建订单
- 订单列表
- 订单详情
- 取消订单
- 订单状态管理

### 支付功能
- 支付方式选择
- 支付处理
- 支付结果展示

### 优惠券
- 优惠券列表
- 优惠券使用

## API 接口

### 用户服务
| 接口 | 方法 | 路径 |
|------|------|------|
| 用户注册 | POST | /api/user/register |
| 用户登录 | POST | /api/user/login |
| 获取用户信息 | GET | /api/user/get/{id} |
| 更新用户信息 | PUT | /api/user/update/{id} |

### 商品服务
| 接口 | 方法 | 路径 |
|------|------|------|
| 商品列表 | GET | /api/product/list |
| 商品详情 | GET | /api/product/get/{id} |
| 分类商品 | GET | /api/product/category/{category} |
| 品牌商品 | GET | /api/product/brand/{brand} |

### 订单服务
| 接口 | 方法 | 路径 |
|------|------|------|
| 创建订单 | POST | /api/order/create |
| 订单详情 | GET | /api/order/get/{id} |
| 用户订单 | GET | /api/order/list/{userId} |
| 取消订单 | POST | /api/order/cancel/{id} |
| 支付订单 | POST | /api/order/pay/{id} |

### 支付服务
| 接口 | 方法 | 路径 |
|------|------|------|
| 支付详情 | GET | /api/pay/id/{id} |
| 订单支付 | GET | /api/pay/order/{orderId} |
| 用户支付记录 | GET | /api/pay/user/{userId} |

### 优惠券服务
| 接口 | 方法 | 路径 |
|------|------|------|
| 用户优惠券 | GET | /api/coupons/user/{userId} |
| 优惠券详情 | GET | /api/coupons/{id} |

## 环境配置

### 开发环境
在 `vite.config.ts` 中配置代理：
```typescript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
    },
  },
}
```

### 生产环境
创建 `.env.production` 文件：
```
VITE_API_BASE_URL=https://your-api-server.com
```

## 部署

### Docker 部署

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Nginx 配置

```nginx
server {
    listen 80;
    server_name localhost;
    
    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://backend:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 开发规范

### 代码风格
- 使用 ESLint + Prettier 进行代码格式化
- 使用 TypeScript 编写所有代码
- 组件使用函数式组件 + Hooks

### 命名规范
- 组件文件：PascalCase（如 `ProductCard.tsx`）
- 工具函数：camelCase（如 `formatPrice.ts`）
- 常量：UPPER_SNAKE_CASE（如 `API_BASE_URL`）

### Git 提交规范
- feat: 新功能
- fix: 修复 Bug
- docs: 文档更新
- style: 代码格式调整
- refactor: 代码重构
- test: 测试相关
- chore: 构建/工具相关

## License

MIT
