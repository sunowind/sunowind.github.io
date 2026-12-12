# Sunowind

个人技术博客，使用 Astro、TypeScript 和 pnpm，部署于 GitHub Pages。

## 内容

- 保持极简文字风格，避免不必要的依赖。
- 使用 `pnpm new-post` 创建文章，图片与文章放在同一目录。
- 保留作者表达风格，不虚构经历或技术结论。保持已发布文章的 slug 稳定。
- 仓库公开。草稿推送后源码仍然可见，私人内容留在本地。

## 发布

- 直接在 `main` 维护，无需创建分支或 PR。
- 提交前运行 `pnpm check` 和 `pnpm build`，只暂存本次要发布的文件。
- 用户授权发布后直接推送，确认 GitHub Actions 部署成功并检查线上页面。

写作与预览命令见 [README.md](README.md)。
