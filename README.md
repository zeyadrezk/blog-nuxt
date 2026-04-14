# Nuxt Blog Lab

A Nuxt rebuild of the existing `vue-blog-lab` project.

It keeps the same blog product shape:

- home page
- blog archive
- blog post detail page
- about page
- shared header, footer, and cards
- local mock content with a service layer

But it changes the framework structure:

- file-based routing with `app/pages`
- shared layout with `app/layouts/default.vue`
- page-level async data loading through `useAsyncData()`
- page metadata through `useSeoMeta()`
- 404 handling through `app/error.vue`

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Structure

- `app/pages`: Nuxt routes
- `app/components`: shared UI
- `app/layouts/default.vue`: shared shell
- `app/error.vue`: custom error page
- `data/posts.js`: mock content
- `services/blogService.js`: async content access layer
- `app/assets/css/main.css`: Tailwind entry and global styles

For the migration summary, see `../vue-blog-lab/NUXT_MIGRATION_GUIDE.md`.
