<template>
  <section class="panel overflow-hidden p-8">
    <div class="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <div>
        <span class="section-label">Weekly Dispatch</span>
        <h2 class="headline mt-5 text-3xl font-bold md:text-4xl">
          Get one practical front-end note every Friday.
        </h2>
        <p class="mt-4 max-w-2xl text-base leading-8 text-slate-300">
          No filler, no fake thought leadership. Just compact lessons on Vue architecture,
          content systems, and product-quality UI examples.
        </p>
      </div>

      <form class="grid gap-3">
        <input
          type="email"
          placeholder="Email address"
          class="rounded-2xl border border-white/10 bg-slate-950/70 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-sky-300/60"
        >
        <button
          type="button"
          class="rounded-2xl bg-gradient-to-r from-rose-400 to-sky-400 px-5 py-4 font-bold text-slate-950 transition hover:brightness-110"
        >
          Join the list
        </button>
      </form>
    </div>
  </section>
</template>
