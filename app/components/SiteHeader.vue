<script setup>
const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Journal', to: '/blog' },
  { label: 'About', to: '/about' },
]
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
    <div class="shell flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
      <NuxtLink
        to="/"
        class="group flex items-center gap-3"
      >
        <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-sky-400 text-sm font-extrabold text-slate-950 shadow-glow transition group-hover:scale-105">
          VL
        </div>
        <div>
          <p class="headline text-lg font-bold">Vue Lab Journal</p>
          <p class="text-xs uppercase tracking-[0.3em] text-slate-400">Nuxt Edition</p>
        </div>
      </NuxtLink>

      <nav class="flex flex-wrap items-center gap-2 rounded-[1.5rem] border border-white/10 bg-white/5 p-1.5 md:rounded-full">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 transition hover:text-white"
          active-class="bg-white text-slate-950"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <NuxtLink
        to="/blog"
        class="rounded-full border border-sky-300/40 bg-sky-300/10 px-5 py-3 text-sm font-semibold text-sky-100 transition hover:border-sky-200 hover:bg-sky-300/20"
      >
        Explore posts
      </NuxtLink>
    </div>
  </header>
</template>
