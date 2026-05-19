import { client } from './sanity'

// Projects
export async function getProjects() {
  return client.fetch(`
    *[_type == "project"] | order(featured desc, publishedAt desc) {
      _id, title, description, techStack, githubUrl, liveUrl,
      metric, featured, publishedAt, "slug": slug.current
    }
  `)
}

// Research Papers
export async function getPapers() {
  return client.fetch(`
    *[_type == "paper"] | order(publishedAt desc) {
      _id, title, venue, abstract, status, tags, publishedAt, pdfUrl
    }
  `)
}

// Achievements
export async function getAchievements() {
  return client.fetch(`
    *[_type == "achievement"] | order(date desc) {
      _id, title, description, icon, date
    }
  `)
}

// Blog posts (optional)
export async function getPosts() {
  return client.fetch(`
    *[_type == "post"] | order(publishedAt desc) {
      _id, title, excerpt, publishedAt, "slug": slug.current
    }
  `)
}
