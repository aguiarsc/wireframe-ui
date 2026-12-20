import type { MetadataRoute } from 'next'

const BASE_URL = 'https://wireframe-ui.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/components', '/blocks', '/docs', '/comparison', '/migration']
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))
}
