<script setup>
useSeoMeta({
  title: 'About | Vue Lab Journal',
  description: 'How the Nuxt rebuild is organized and why the structure is different from the plain Vue version.',
})
</script>

<template>
  <main class="pb-16">
    <section class="shell grid gap-10 pb-16 pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:pt-16">
      <div>
        <span class="section-label">About the rebuild</span>
        <h1 class="headline mt-6 text-4xl font-bold sm:text-5xl">How this Nuxt example is organized.</h1>
        <p class="mt-5 max-w-xl text-lg leading-8 text-slate-300">
          The goal was not to reproduce the old app literally. The goal was to preserve the same
          product shape while letting Nuxt own the parts it is better at.
        </p>
      </div>

      <div class="grid gap-5">
        <div class="panel p-6">
          <h2 class="headline text-2xl font-bold text-white">File-based routes</h2>
          <p class="mt-4 text-sm leading-7 text-slate-300">
            Home, archive, detail, and about pages live in `app/pages`, so route structure follows
            files instead of a hand-written router config.
          </p>
        </div>

        <div class="panel p-6">
          <h2 class="headline text-2xl font-bold text-white">Server-friendly data loading</h2>
          <p class="mt-4 text-sm leading-7 text-slate-300">
            The app still reads from arrays today, but page-level fetching now goes through
            `useAsyncData()` instead of `onMounted()`, which is a cleaner path for SSR and SEO.
          </p>
        </div>

        <div class="panel p-6">
          <h2 class="headline text-2xl font-bold text-white">Shared layout shell</h2>
          <p class="mt-4 text-sm leading-7 text-slate-300">
            Header, footer, and the global background now live in `app/layouts/default.vue` so
            page files stay focused on page-level orchestration.
          </p>
        </div>

        <div class="panel p-6">
          <h2 class="headline text-2xl font-bold text-white">Same component boundary</h2>
          <p class="mt-4 text-sm leading-7 text-slate-300">
            Shared components still handle cards, navigation, footer, and call-to-action sections.
            The difference is mostly framework structure, not product architecture.
          </p>
        </div>
      </div>
    </section>
  </main>
</template>
