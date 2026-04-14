<script setup>
const error = useError()

function handleRedirect() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <main class="shell flex min-h-[70vh] items-center justify-center py-20">
    <div class="panel max-w-xl p-10 text-center">
      <p class="text-sm uppercase tracking-[0.35em] text-slate-500">
        {{ error?.statusCode || 404 }}
      </p>
      <h1 class="headline mt-4 text-4xl font-bold text-white">
        {{ error?.statusMessage || 'Route not found' }}
      </h1>
      <p class="mt-4 text-base leading-8 text-slate-300">
        The page or article you requested does not exist in this Nuxt example app.
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          class="rounded-full bg-white px-6 py-3 font-bold text-slate-950 transition hover:bg-slate-100"
          @click="handleRedirect"
        >
          Home
        </button>
        <NuxtLink
          to="/blog"
          class="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
        >
          Browse posts
        </NuxtLink>
      </div>
    </div>
  </main>
</template>
