<script setup>
import { fetchPostBySlug, fetchRelatedPosts } from '~~/services/blogService'

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))

const { data: articleState, pending, error: articleError } = await useAsyncData(
  () => `post-${slug.value}`,
  async () => {
    const entry = await fetchPostBySlug(slug.value)

    if (!entry) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Article not found',
      })
    }

    return {
      post: entry,
      relatedPosts: await fetchRelatedPosts(entry.slug, entry.category),
    }
  },
  {
    watch: [slug],
    default: () => ({
      post: null,
      relatedPosts: [],
    }),
  },
)

if (articleError.value) {
  throw articleError.value
}

watch(articleError, (value) => {
  if (value) {
    showError(value)
  }
})

const post = computed(() => articleState.value.post)
const relatedPosts = computed(() => articleState.value.relatedPosts)
const articleTags = computed(() => post.value?.tags ?? [])

useSeoMeta({
  title: () => (post.value ? `${post.value.title} | Vue Lab Journal` : 'Article | Vue Lab Journal'),
  description: () => post.value?.excerpt ?? 'Article detail page for Vue Lab Journal.',
})
</script>

<template>
  <main class="pb-16">
    <section v-if="pending" class="shell py-20">
      <div class="panel p-10 text-center text-slate-300">Loading article...</div>
    </section>

    <template v-else-if="post">
      <section class="shell grid gap-10 pb-14 pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:pt-16">
        <div>
          <NuxtLink
            to="/blog"
            class="inline-flex items-center gap-2 text-sm font-semibold text-sky-200 transition hover:text-white"
          >
            <span>&larr;</span>
            <span>Back to journal</span>
          </NuxtLink>

          <div class="mt-6 flex flex-wrap gap-3">
            <span class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-rose-200">
              {{ post.category }}
            </span>
            <span class="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">
              {{ post.publishedLabel }}
            </span>
            <span class="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">
              {{ post.readTime }}
            </span>
          </div>

          <h1 class="headline mt-6 max-w-4xl text-balance text-4xl font-bold sm:text-5xl lg:text-6xl">
            {{ post.title }}
          </h1>
          <p class="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{{ post.excerpt }}</p>

          <div class="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <div>
              <p class="font-semibold text-white">{{ post.author }}</p>
              <p>{{ post.authorRole }}</p>
            </div>
            <span class="h-1 w-1 rounded-full bg-slate-500"></span>
            <span>{{ post.metrics.views }} readers</span>
            <span class="h-1 w-1 rounded-full bg-slate-500"></span>
            <span>{{ post.metrics.shares }} shares</span>
          </div>
        </div>

        <div class="panel overflow-hidden shadow-glow">
          <img :src="post.hero" :alt="post.title" class="h-full max-h-[34rem] w-full object-cover">
        </div>
      </section>

      <section class="shell grid gap-12 pb-20 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article class="panel p-8 md:p-10">
          <div class="space-y-6 text-base leading-8 text-slate-200">
            <p
              v-for="paragraph in post.body"
              :key="paragraph"
            >
              {{ paragraph }}
            </p>
          </div>
        </article>

        <aside class="space-y-6">
          <div class="panel p-6">
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Tagged for</p>
            <div class="mt-4 flex flex-wrap gap-3">
              <span
                v-for="tag in articleTags"
                :key="tag"
                class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <div class="panel p-6">
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Why this shape?</p>
            <p class="mt-4 text-sm leading-7 text-slate-300">
              The detail view stays thin because routing, fetching, and related-content lookup are
              handled through a dedicated mock service layer.
            </p>
          </div>
        </aside>
      </section>

      <section v-if="relatedPosts.length" class="shell space-y-8 pb-20">
        <div>
          <span class="section-label">Related reading</span>
          <h2 class="headline mt-5 text-3xl font-bold">More from {{ post.category }}</h2>
        </div>
        <div class="grid gap-6 lg:grid-cols-3">
          <PostCard
            v-for="entry in relatedPosts"
            :key="entry.id"
            :post="entry"
            compact
          />
        </div>
      </section>
    </template>
  </main>
</template>
