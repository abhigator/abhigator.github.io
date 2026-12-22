import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getPublishedPosts() {
  const posts = await cms.getEntries('blog')
  return posts
    .filter((p) => p.data.status === 'published')
    .sort((a, b) => String(b.data.date ?? '').localeCompare(String(a.data.date ?? '')))
}

export async function getPublishedPhotos() {
  const photos = await cms.getEntries('gallery')
  return photos
    .filter((p) => p.data.status === 'published')
    .sort((a, b) => String(b.data.date ?? '').localeCompare(String(a.data.date ?? '')))
}
