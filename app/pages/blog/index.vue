<script setup>
import { fetchCategorySummary, fetchPosts } from '~~/services/blogService'

useSeoMeta({
  title: 'Journal | Vue Lab Journal',
  description: 'A routed journal powered by local mock data and Nuxt page conventions.',
})

const activeCategory = ref('All')

const { data: posts } = await useAsyncData('posts', fetchPosts, {
  default: () => [],
})

const { data: categories } = await useAsyncData('categories', fetchCategorySummary, {
  default: () => [],
})

const filteredPosts = computed(() => {
  if (activeCategory.value === 'All') {
    return posts.value
  }

  return posts.value.filter((post) => post.category === activeCategory.value)
})
</script>

<template>
  <main class="pb-16">
    <section class="shell pb-12 pt-12 md:pt-16">
      <span class="section-label">Editorial archive</span>
      <div class="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 class="headline max-w-3xl text-4xl font-bold sm:text-5xl">A Nuxt journal powered by local mock data.</h1>
          <p class="mt-4 max-w-2xl text-base leading-8 text-slate-300">
            The data still comes from arrays behind a small service layer, so switching to
            `json-server` or a real API later stays straightforward.
          </p>
        </div>
        <p class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
          {{ filteredPosts.length }} visible posts
        </p>
      </div>
    </section>

    <section class="shell pb-10">
      <div class="flex flex-wrap gap-3">
        <button
          type="button"
          class="rounded-full px-4 py-2 text-sm font-semibold transition"
          :class="activeCategory === 'All'
            ? 'bg-white text-slate-950'
            : 'border border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10 hover:text-white'"
          @click="activeCategory = 'All'"
        >
          All
        </button>

        <button
          v-for="category in categories"
          :key="category.name"
          type="button"
          class="rounded-full px-4 py-2 text-sm font-semibold transition"
          :class="activeCategory === category.name
            ? 'bg-white text-slate-950'
            : 'border border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10 hover:text-white'"
          @click="activeCategory = category.name"
        >
          {{ category.name }} · {{ category.total }}
        </button>
      </div>
    </section>

    <section class="shell pb-20">
      <div class="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <PostCard
          v-for="post in filteredPosts"
          :key="post.id"
          :post="post"
          compact
        />
      </div>
    </section>

    <section class="shell pb-20">
      <NewsletterPanel />
    </section>
  </main>
</template>
