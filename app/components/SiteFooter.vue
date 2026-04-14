<template>
  <footer class="border-t border-white/10 py-10">
    <div class="shell flex flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="headline text-lg font-bold text-white">Vue Lab Journal</p>
        <p>Built with Nuxt, Tailwind, and a mock content service.</p>
      </div>

      <div class="flex flex-wrap gap-5">
        <NuxtLink to="/" class="soft-link">Home</NuxtLink>
        <NuxtLink to="/blog" class="soft-link">Journal</NuxtLink>
        <NuxtLink to="/about" class="soft-link">About</NuxtLink>
      </div>
    </div>
  </footer>
</template>
