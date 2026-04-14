<script setup>
defineProps({
  post: {
    type: Object,
    required: true,
  },
  compact: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <article class="panel group overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.08]">
    <NuxtLink :to="`/blog/${post.slug}`" class="block">
      <div class="relative overflow-hidden">
        <img
          :src="post.hero"
          :alt="post.title"
          class="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          :class="compact ? 'sm:h-48' : ''"
        >
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-transparent"></div>
        <div class="absolute left-5 top-5">
          <span class="rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-rose-200">
            {{ post.category }}
          </span>
        </div>
      </div>

      <div class="space-y-4 p-6">
        <div class="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-slate-400">
          <span>{{ post.publishedLabel }}</span>
          <span class="h-1 w-1 rounded-full bg-slate-500"></span>
          <span>{{ post.readTime }}</span>
        </div>

        <div>
          <h3 class="headline text-2xl font-bold text-white">{{ post.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-slate-300">{{ post.excerpt }}</p>
        </div>

        <div class="flex items-center justify-between gap-4 pt-2 text-sm">
          <div>
            <p class="font-semibold text-white">{{ post.author }}</p>
            <p class="text-slate-400">{{ post.authorRole }}</p>
          </div>
          <span class="rounded-full border border-white/10 px-3 py-1 font-medium text-slate-300">
            {{ post.metrics.views }}
          </span>
        </div>
      </div>
    </NuxtLink>
  </article>
</template>
