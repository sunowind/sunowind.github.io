import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://sunowind.github.io',
  output: 'static',
  integrations: [sitemap()],
})
