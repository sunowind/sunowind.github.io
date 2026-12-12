import rss from '@astrojs/rss'
import type { APIRoute } from 'astro'
import { posts } from '../posts'

export const GET: APIRoute = async ({ site }) => rss({
  title: 'Sunowind',
  description: '技术实践、思考和日常探索',
  site: site!,
  items: (await posts(false)).map(({ title, slug, day }) => ({
    title,
    link: `/blog/${slug}/`,
    pubDate: new Date(day + 'T00:00:00+08:00'),
  })),
})
