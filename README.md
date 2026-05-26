# Forza Horizon 6 Guide Hub

Unofficial English guide website for **Forza Horizon 6 (FH6)** — built with React, Tailwind CSS, and Vite. Mobile-first, SEO-friendly, ready to deploy on Vercel.

## Pages

| Route | Page |
|-------|------|
| `/` | Home — latest guides & update log |
| `/guides` | Gameplay guides |
| `/map` | Japan map & Treasure Cars |
| `/codes` | Redeem codes |
| `/bugs` | Bug tracker |
| `/beginners` | Beginner guide |
| `/faq` | FAQ |

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

---

## 中文部署步骤（Vercel）

### 方式一：Vercel 网页部署（推荐，无需命令行）

1. **准备代码**
   - 项目文件夹：`forza-horizon-6-guide`
   - 将整个文件夹上传到 GitHub 新建仓库（或使用 GitLab / Bitbucket）

2. **注册 Vercel**
   - 打开 [https://vercel.com](https://vercel.com)
   - 使用 GitHub 账号登录

3. **导入项目**
   - 点击 **Add New → Project**
   - 选择刚创建的 GitHub 仓库
   - Vercel 会自动识别为 **Vite** 项目
   - 保持默认设置：
     - **Framework Preset:** Vite
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
   - 点击 **Deploy**

4. **等待部署**
   - 约 1–2 分钟后获得免费域名，例如：`https://forza-horizon-6-guide.vercel.app`

5. **更新 SEO 域名（重要）**
   部署成功后，将以下文件中的 `your-domain.vercel.app` 替换为你的实际 Vercel 域名：
   - `public/robots.txt`
   - `public/sitemap.xml`
   - `src/components/SEO.jsx`（`url` 变量）
   - 修改后重新 push 到 GitHub，Vercel 会自动重新部署

---

### 方式二：Vercel CLI 部署

1. **安装 Node.js**（18 或以上）：[https://nodejs.org](https://nodejs.org)

2. **进入项目目录并安装依赖**
   ```bash
   cd forza-horizon-6-guide
   npm install
   ```

3. **本地预览（可选）**
   ```bash
   npm run dev
   ```

4. **安装 Vercel CLI 并登录**
   ```bash
   npm i -g vercel
   vercel login
   ```

5. **部署**
   ```bash
   vercel
   ```
   首次部署按提示选择：
   - Link to existing project? → **No**
   - Project name → 自定义名称
   - Directory → **./**（直接回车）

6. **生产环境部署**
   ```bash
   vercel --prod
   ```

---

### 自定义域名（可选）

1. 在 Vercel 项目面板 → **Settings → Domains**
2. 添加你的域名（如 `fh6guide.com`）
3. 按提示在域名 DNS 中添加 CNAME 记录
4. 更新 `SEO.jsx`、`sitemap.xml`、`robots.txt` 中的域名为自定义域名

---

### 项目结构

```
forza-horizon-6-guide/
├── public/           # 静态资源（favicon, robots.txt, sitemap）
├── src/
│   ├── components/   # Header, Footer, SEO, Layout 等
│   ├── data/         # 攻略内容数据（可在此更新内容）
│   ├── pages/        # 7 个页面组件
│   ├── App.jsx       # 路由配置
│   └── main.jsx      # 入口
├── vercel.json       # SPA 路由重写（React Router 必需）
├── package.json
└── vite.config.js
```

### 更新内容

编辑 `src/data/` 下的 JS 文件即可更新攻略内容，无需改页面结构：

- `guides.js` — 攻略文章
- `mapRegions.js` — 地图区域
- `codes.js` — 兑换码
- `bugs.js` — BUG 列表
- `beginners.js` — 新手指南
- `faq.js` — 常见问题
- `changelog.js` — 更新日志

修改后 push 到 GitHub，Vercel 会自动重新构建部署。

---

### 常见问题

| 问题 | 解决方案 |
|------|----------|
| 刷新子页面 404 | 已配置 `vercel.json` SPA 重写，确认文件存在 |
| 样式不生效 | 确认 `npm run build` 本地无报错 |
| SEO 不生效 | 检查 `SEO.jsx` 中 canonical URL 是否已改为真实域名 |

---

**Disclaimer:** Unofficial fan site. Not affiliated with Xbox Game Studios or Playground Games.
