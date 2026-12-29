# Supermall · 精选生活好物

基于 **Vue 2 + Vue CLI 4** 构建的轻量化商城前端项目，提供干净克制的精品生活方式电商预览体验。

## 功能概览

- **首页展示**：主视觉推广区、精选商品网格与品牌理念板块。
- **商品浏览与筛选**：支持按分类（全部 / 服饰 / 配饰 / 家居）筛选及按价格排序（默认 / 升序 / 降序）。
- **商品详情与规格选择**：点击商品卡片可打开详情弹窗，查看介绍、选择规格并加入购物袋。
- **侧边购物袋**：支持数量增减、移除商品、全场满 ¥399 包邮提示、小计实时计算、演示订单生成，并通过 `localStorage` 本地持久化保存。
- **响应式适配**：兼容桌面端、平板与移动端浏览，支持键盘 `Esc` 关闭弹窗与抽屉。

> 当前为前端演示模式，商品数据维护在 `src/common/const.js`，下单不会发起真实支付。

---

## 环境要求与依赖版本

### 1. Node.js 与包管理器

| 工具 | 推荐版本 | 说明 |
| --- | --- | --- |
| **Node.js** | **22 LTS**（当前环境已验证）或 **18 / 20 LTS** | Vue CLI 4 基于 Webpack 4，在 Node.js 17+ 中需要 `--openssl-legacy-provider` 兼容参数，项目 `package.json` 脚本已内置该参数 |
| **Node.js（原生兼容）** | **14 / 16 LTS** | 若不想使用 OpenSSL 兼容参数，可使用 Node.js 16（已停止官方维护，仅作历史参考） |
| **npm** | **>= 8.x**（随 Node.js 自带） | 仓库包含 `package-lock.json`，建议使用 `npm install` 或 `npm ci` |

检查本地环境版本：

```bash
node -v
npm -v
```

### 2. 主要依赖（见 `package.json`）

- `vue`: `^2.6.11`（当前实际安装 `2.7.16`）
- `vue-template-compiler`: `^2.6.11`（与 `vue` 版本保持一致，当前 `2.7.16`）
- `core-js`: `^3.6.5`
- `@vue/cli-service`: `~4.4.0`
- `@vue/cli-plugin-babel` / `@vue/cli-plugin-eslint`: `~4.4.0`
- `eslint`: `^6.7.2` + `prettier`: `^1.19.1`

---

## 目录结构

```text
/
├── public/
│   ├── favicon.ico
│   └── index.html              # HTML 入口模板与标题配置
├── src/
│   ├── assets/
│   │   ├── css/
│   │   │   ├── base.css        # 全局样式变量与基础重置
│   │   │   └── normalize.css   # 浏览器默认样式归一化
│   │   └── images/             # 主图与商品图片资源
│   ├── common/
│   │   ├── const.js            # 分类、排序、商品清单与品牌理念数据
│   │   └── util.js             # 价格格式化、防抖等工具函数
│   ├── components/
│   │   ├── AppHeader.vue       # 顶部导航栏
│   │   ├── CartDrawer.vue      # 侧边购物袋抽屉
│   │   ├── ProductCard.vue     # 商品卡片组件
│   │   └── ProductModal.vue    # 商品详情与规格弹窗
│   ├── views/
│   │   └── Home.vue            # 首页视图
│   ├── App.vue                 # 根组件与购物袋状态管理
│   └── main.js                 # 应用入口
├── babel.config.js             # Babel 配置
├── vue.config.js               # Vue CLI、路径别名与开发服务配置
├── package.json
├── package-lock.json
├── .editorconfig
├── .gitignore
└── LICENSE
```

### 路径别名（`vue.config.js`）

| 别名 | 指向目录 | 说明 |
| --- | --- | --- |
| `@` | `src/` | Vue CLI 默认别名 |
| `assets` | `src/assets/` | 样式与图片资源 |
| `common` | `src/common/` | 常量与通用工具 |
| `components` | `src/components/` | 可复用业务组件 |
| `network` | `src/network/` | 预留网络请求层（尚未创建） |
| `views` | `src/views/` | 页面级视图组件 |

---

## 快速开始

### 1. 安装依赖

```bash
# 常规安装
npm install

# CI 或严格按锁文件安装（推荐生产构建使用）
npm ci
```

### 2. 启动开发服务

```bash
npm run dev
# 或
npm run serve
```

启动后访问：`http://localhost:3000`（服务已配置监听 `0.0.0.0:3000`）。

> 说明：为适配云端 iframe 预览环境，`vue.config.js` 默认设置了 `hot: false` 与 `liveReload: false`。如果在本地开发需要自动热更新，可将这两项改为 `true`（或删除）。

### 3. 代码检查与格式化

```bash
npm run lint
```

注意：`vue-cli-service lint` 默认会按 ESLint + Prettier 规则自动修复部分格式问题。

---

## 构建与部署指南

### 1. 生产环境打包

```bash
npm run build
```

构建完成后会在项目根目录生成 `dist/` 文件夹，包含可直接发布的纯静态资源：

```text
dist/
├── index.html
├── favicon.ico
├── css/
├── js/
└── img/
```

本地验证生产产物（可选）：

```bash
npx serve dist -l 3000
```

> 若计划将站点部署在子路径（例如 `https://example.com/supermall/`），需先在 `vue.config.js` 中增加 `publicPath: '/supermall/'` 再执行 `npm run build`。

### 2. 部署到 Nginx 服务器

将 `dist/` 目录上传至服务器（如 `/var/www/supermall`），参考以下站点配置：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/supermall;
    index index.html;

    # 开启 gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/javascript application/json image/svg+xml;
    gzip_min_length 1024;

    # 静态资源长期缓存（文件名带 hash）
    location ~* \.(js|css|png|jpg|jpeg|gif|svg|ico|woff2?)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # HTML 不缓存，确保发布后能拉到最新版本
    location / {
        try_files $uri $uri/ /index.html;
        add_header Cache-Control "no-cache";
    }
}
```

检查配置并重载 Nginx：

```bash
sudo nginx -t && sudo systemctl reload nginx
```

### 3. 使用 Docker 部署

在项目根目录创建 `Dockerfile`：

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

构建并启动容器：

```bash
docker build -t supermall:latest .
docker run -d --name supermall -p 8080:80 supermall:latest
```

### 4. 部署到静态托管平台（Vercel / Netlify / Cloudflare Pages）

通用构建参数如下：

- **安装命令**：`npm ci`（或 `npm install`）
- **构建命令**：`npm run build`
- **输出目录**：`dist`
- **Node.js 版本**：`22`（或 `18` / `20`）
- **环境变量**（如平台未沿用脚本中的参数时添加）：`NODE_OPTIONS=--openssl-legacy-provider`

---

## 常见问题

1. **报错 `Error: error:0308010C:digital envelope routines::unsupported`**
   - 原因：Node.js 17+ 升级了 OpenSSL 3，与 Webpack 4 默认哈希算法不兼容。
   - 解决：使用项目提供的 `npm run dev` / `npm run build` 脚本（已内置 `--openssl-legacy-provider`），或手动设置环境变量 `export NODE_OPTIONS="--openssl-legacy-provider"` 后再运行命令。

2. **在 Windows CMD / PowerShell 中运行 `npm run dev` 报错**
   - 原因：`package.json` 中的 `NODE_OPTIONS="$NODE_OPTIONS --openssl-legacy-provider"` 为类 Unix Shell 写法。
   - 解决（PowerShell）：先执行 `$env:NODE_OPTIONS="--openssl-legacy-provider"`，再执行 `npx vue-cli-service serve --host 0.0.0.0 --port 3000`；打包时同理运行 `npx vue-cli-service build`。
   - 解决（CMD）：先执行 `set NODE_OPTIONS=--openssl-legacy-provider`，再运行对应命令。

3. **页面显示空白或样式未更新**
   - 确认构建/开发服务已完成首屏编译并监听在 `3000` 端口。
   - 由于默认关闭了 HMR，修改代码后请手动刷新浏览器预览页面，必要时查看浏览器控制台（F12）错误信息。

4. **接入真实后端接口**
   - 建议在 `src/network/` 下新增请求封装，将 `src/common/const.js` 中的演示商品清单替换为接口数据，并同步更新 `vue.config.js` 的 `devServer.proxy` 以处理本地跨域。

---

## 许可证

详见仓库根目录 [LICENSE](./LICENSE)。
