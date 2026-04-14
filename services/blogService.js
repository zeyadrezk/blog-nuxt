import { posts } from '../data/posts'

const responseDelay = 120

function sleep(ms = responseDelay) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function sortNewestFirst(collection) {
  return [...collection].sort((left, right) => {
    return new Date(right.date).getTime() - new Date(left.date).getTime()
  })
}

function normalizePost(post) {
  return {
    ...post,
    publishedLabel: new Intl.DateTimeFormat('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(post.date)),
  }
}

export async function fetchPosts() {
  await sleep()
  return sortNewestFirst(posts).map(normalizePost)
}

export async function fetchFeaturedPosts() {
  const collection = await fetchPosts()
  return collection.filter((post) => post.featured)
}

export async function fetchPostBySlug(slug) {
  await sleep()
  const post = posts.find((entry) => entry.slug === slug)
  return post ? normalizePost(post) : null
}

export async function fetchRelatedPosts(slug, category) {
  const collection = await fetchPosts()
  return collection
    .filter((post) => post.slug !== slug && post.category === category)
    .slice(0, 3)
}

export async function fetchCategorySummary() {
  const collection = await fetchPosts()
  return Object.entries(
    collection.reduce((summary, post) => {
      summary[post.category] = (summary[post.category] || 0) + 1
      return summary
    }, {}),
  )
    .map(([name, total]) => ({ name, total }))
    .sort((left, right) => right.total - left.total)
}

export async function fetchPostMetrics() {
  const collection = await fetchPosts()

  return {
    totalPosts: collection.length,
    categories: new Set(collection.map((post) => post.category)).size,
    totalReaders: '45K+',
  }
}
