import { getCollection } from 'astro:content'

const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' })

export async function posts(includeDrafts = import.meta.env.DEV) {
  const entries = await getCollection('blog')
  const sources = new Map<string, string>()
  for (const { id, data: { slug } } of entries) {
    if (sources.has(slug)) throw new Error(`Duplicate slug "${slug}": ${sources.get(slug)}, ${id}`)
    sources.set(slug, id)
  }
  return entries.filter(entry => includeDrafts || !entry.data.draft).map(entry => {
    const { date, slug, title } = entry.data
    const instant = Date.parse(date.length === 10 ? date + 'T00:00:00+08:00' : date)
    return { entry, slug, title, day: calendar.format(instant) }
  }).sort((a, b) => b.day.localeCompare(a.day) || a.slug.localeCompare(b.slug, 'en'))
}
