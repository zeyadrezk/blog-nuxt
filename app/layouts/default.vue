<template>
  <div class="min-h-screen bg-ink-950 text-white">
    <div class="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(circle_at_top,_rgba(248,113,113,0.22),_transparent_34%),radial-gradient(circle_at_18%_20%,_rgba(125,211,252,0.18),_transparent_28%),linear-gradient(180deg,_#020617_0%,_#0f172a_42%,_#111827_100%)]"></div>
    <SiteHeader />
    <slot />
    <SiteFooter />
  </div>
</template>
