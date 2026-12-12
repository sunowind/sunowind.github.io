import { mkdir, writeFile } from 'node:fs/promises'

const [slug, ...words] = process.argv.slice(2)
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage: pnpm new-post <lowercase-slug> [title]')
  process.exit(1)
}

const title = words.join(' ').trim() || slug
const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format()
const root = 'src/content/blog'
const directory = `${root}/${slug}`

try {
  await mkdir(root, { recursive: true })
  await mkdir(directory)
  await writeFile(`${directory}/index.md`, `---
title: ${JSON.stringify(title)}
slug: ${JSON.stringify(slug)}
date: '${date}'
draft: true
---

`, { flag: 'wx' })
  console.log(`Created ${directory}/index.md\nRun pnpm dev and open /blog/${slug}/`)
} catch (error) {
  if (error.code !== 'EEXIST') throw error
  console.error(`${directory} already exists. No files were overwritten.`)
  process.exitCode = 1
}
