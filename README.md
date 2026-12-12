# Sunowind

[Personal site and blog](https://sunowind.github.io/) built with Astro, TypeScript and Markdown.

## Getting started

Use the Node.js version in `.node-version` and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Astro. Edit the introduction in `src/pages/index.astro`, shared navigation in `src/layouts/Base.astro` and typography in `src/style.css`.

## Write a post

From the repository root, run:

```sh
pnpm new-post git-testing "Git 测试实践"
```

This creates `src/content/blog/git-testing/index.md`. Omit the title to use the slug as a placeholder. Use lowercase ASCII letters and digits separated by single hyphens. The command refuses to overwrite an existing directory.

```markdown
---
title: "Git 测试实践"
slug: "git-testing"
date: '2026-12-12'
draft: true
---

Write here. Place images next to this file and use relative paths.

![Example](./example.png)
```

- The date defaults to today in Asia/Shanghai. Adjust it before publishing. Future dates do not schedule publication.
- Keep the slug unique and stable. Changing the title leaves `/blog/git-testing/` intact.
- Run `pnpm dev` to preview drafts. Look for **[草稿]** on the home page or blog index.
- Set `draft: false` when ready. Omitting the field also publishes the post.

**This repository is public.** Pushed Markdown and images are visible on GitHub even for drafts. Keep private material local.

## Check and publish

```sh
pnpm check
pnpm build
pnpm preview
```

These commands check types, generate the static site in `dist/`, and serve the latest build. Rebuild after edits. Drafts are excluded from the production pages, sitemap and RSS feed.

Work directly on `main`. Review what you stage and replace `git-testing` with your post directory.

```sh
git add -- src/content/blog/git-testing
git diff --cached --stat
git commit -m "post: Git testing"
git push origin main
```

Each push to `main` runs [GitHub Actions](.github/workflows/pages.yml) to check, build and deploy the site. Verify the [Pages run](https://github.com/sunowind/sunowind.github.io/actions/workflows/pages.yml) and the published page. To redeploy manually, run the Pages workflow on `main`.
