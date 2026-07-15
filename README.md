# Sdl · 师栋梁剪辑师作品集

使用 React 18、TypeScript、Vite、Tailwind CSS 构建的专业剪辑师作品集网站。

## 本地运行

本项目需要 Node.js 18+（推荐 Node.js 20）。

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

为当前 GitHub Pages 仓库 `sdl-111-github.io` 手动生成部署文件：

```bash
npm run build:github
```

该命令生成的资源路径会是 `/sdl-111-github.io/assets/...`，不要使用普通 `npm run build` 的根路径版本手动部署到这个项目仓库。

## 替换作品内容

统一编辑 `src/data/portfolio.ts`：

- 将 `videoUrl` 替换成腾讯云 COS 的 `.mp4` 对象直链。
- 将 `thumbnail` 替换成作品封面地址。
- 按需修改标题、分类、简介、标签和年份。
- 当前预置第四个演示作品；若只有三个视频，可删除第四项或补充新地址。

腾讯云 COS 需要为访问域名配置允许 `GET`、`HEAD` 的跨域规则，并允许网站域名作为 Origin；视频建议使用 H.264/AAC 编码以保证浏览器兼容性。

## GitHub Pages 部署

项目会根据部署环境处理基础路径：

- 普通执行 `npm run build` 时使用根路径 `/`，适用于 Vercel、EdgeOne、Netlify、自有服务器或将 `dist` 内容上传到网站根目录。
- `App.tsx` 会从 Vite 的 `BASE_URL` 自动生成路由 `basename`。
- `.github/workflows/deploy.yml` 会读取实际 GitHub 仓库名，自动使用 `/<仓库名>/` 构建并发布 `dist`。
- `public/404.html` 用于支持子路由刷新

部署步骤：

1. 在 GitHub 新建仓库，本项目使用仓库名 `sdl-111-github.io`。
2. 将本项目推送到仓库的 `main` 分支。
3. 打开仓库 `Settings > Pages`。
4. 在 `Build and deployment > Source` 中选择 `GitHub Actions`。
5. 等待 `Deploy to GitHub Pages` 工作流完成。
6. 访问 `https://你的GitHub用户名.github.io/实际仓库名/`。

若使用 `用户名.github.io` 作为仓库名，工作流会自动使用根路径 `/`。
