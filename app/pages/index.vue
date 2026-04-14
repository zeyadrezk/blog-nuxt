<script setup>
import {
  fetchCategorySummary,
  fetchFeaturedPosts,
  fetchPostMetrics,
} from '~~/services/blogService'

useSeoMeta({
  title: 'Vue Lab Journal | Nuxt Edition',
  description: 'A blog example rebuilt on Nuxt with file-based routing and server-friendly data loading.',
})

const { data: featuredPosts } = await useAsyncData('featured-posts', fetchFeaturedPosts, {
  default: () => [],
})

const { data: categorySummary } = await useAsyncData('category-summary', fetchCategorySummary, {
  default: () => [],
})

const { data: stats } = await useAsyncData('post-metrics', fetchPostMetrics, {
  default: () => ({
    totalPosts: 0,
    categories: 0,
    totalReaders: '0',
  }),
})
</script>

<template>
  <main class="pb-16">
    <section class="shell grid gap-10 pb-20 pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:pt-20">
      <div class="animate-appear">
        <span class="section-label">Nuxt + File Routing + Tailwind</span>
        <h1 class="headline mt-6 max-w-4xl text-balance text-5xl font-bold leading-none sm:text-6xl lg:text-7xl">
          The same blog example, rebuilt with Nuxt primitives.
        </h1>
        <p class="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          This version keeps the same product shape, but lets Nuxt handle routing, layout,
          metadata, and async page loading.
        </p>

        <div class="mt-8 flex flex-wrap gap-4">
          <NuxtLink
            to="/blog"
            class="rounded-full bg-white px-6 py-3 font-bold text-slate-950 transition hover:bg-slate-100"
          >
            Read the journal
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
          >
            How the app is structured
          </NuxtLink>
        </div>
      </div>

      <div class="panel grid gap-4 p-5 text-left shadow-glow">
        <div class="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          <div class="rounded-[1.6rem] border border-white/10 bg-slate-950/70 p-5">
            <p class="text-sm uppercase tracking-[0.3em] text-slate-500">Posts</p>
            <p class="headline mt-3 text-4xl font-bold">{{ stats.totalPosts }}</p>
          </div>
          <div class="rounded-[1.6rem] border border-white/10 bg-slate-950/70 p-5">
            <p class="text-sm uppercase tracking-[0.3em] text-slate-500">Categories</p>
            <p class="headline mt-3 text-4xl font-bold">{{ stats.categories }}</p>
          </div>
          <div class="rounded-[1.6rem] border border-white/10 bg-slate-950/70 p-5">
            <p class="text-sm uppercase tracking-[0.3em] text-slate-500">Readers</p>
            <p class="headline mt-3 text-4xl font-bold">{{ stats.totalReaders }}</p>
          </div>
        </div>

        <div class="rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] p-5">
          <p class="text-sm font-semibold uppercase tracking-[0.25em] text-sky-200">Editorial mix</p>
          <div class="mt-5 space-y-4">
            <div
              v-for="category in categorySummary"
              :key="category.name"
              class="flex items-center justify-between gap-5"
            >
              <div class="flex items-center gap-3">
                <span class="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-rose-300 to-sky-300"></span>
                <span class="font-medium text-white">{{ category.name }}</span>
              </div>
              <span class="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300">
                {{ category.total }} articles
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="shell space-y-8 pb-20">
      <div class="flex items-end justify-between gap-6">
        <div>
          <span class="section-label">Featured reading</span>
          <h2 class="headline mt-5 text-3xl font-bold md:text-4xl">Start with the strongest examples.</h2>
        </div>

        <NuxtLink to="/blog" class="soft-link hidden md:inline-flex">
          View all posts
        </NuxtLink>
      </div>

      <div class="grid gap-6 lg:grid-cols-2">
        <PostCard
          v-for="post in featuredPosts"
          :key="post.id"
          :post="post"
        />
      </div>
    </section>

    <section class="shell pb-20">
      <NewsletterPanel />
    </section>
  </main>
</template>
