export const posts = [
  {
    id: 1,
    slug: 'systems-thinking-for-front-end-teams',
    title: 'Systems thinking for front-end teams',
    excerpt:
      'A practical way to move from page-by-page coding to resilient product architecture without overengineering every sprint.',
    category: 'Architecture',
    author: 'Mara Stone',
    authorRole: 'Product Design Engineer',
    date: '2026-03-02',
    readTime: '7 min read',
    featured: true,
    hero:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    tags: ['Vue', 'Architecture', 'Teamwork'],
    metrics: {
      views: '12.4K',
      shares: 184,
    },
    body: [
      'Most front-end teams accumulate complexity slowly. A route here, a modal there, one more store action, one more fetch call. Nothing looks especially broken, but delivery gets harder each month.',
      'Systems thinking is useful because it changes the unit of design. Instead of asking whether one component is elegant, ask whether the product can absorb change without repeated rewrites. That pushes you toward stable content models, predictable route structure, and UI patterns that can stretch.',
      'In Vue applications, the biggest gains often come from three moves: keep domain data separate from rendering concerns, let the router express product structure, and treat components as presentation contracts rather than tiny apps with secret behavior.',
      'Senior teams are not defined by complexity. They are defined by restraint. They make fewer primitives, document stronger defaults, and design examples that a mid-level engineer can extend without breaking the shape of the product.',
    ],
  },
  {
    id: 2,
    slug: 'inside-the-modern-content-pipeline',
    title: 'Inside the modern content pipeline',
    excerpt:
      'How editorial teams ship faster when content models, media decisions, and layout systems are designed together from day one.',
    category: 'Workflow',
    author: 'Ari Vega',
    authorRole: 'Editorial Systems Lead',
    date: '2026-02-18',
    readTime: '5 min read',
    featured: true,
    hero:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    tags: ['Content', 'Operations', 'Publishing'],
    metrics: {
      views: '9.8K',
      shares: 96,
    },
    body: [
      'A strong content pipeline is not a spreadsheet and a Slack channel. It is a system of decisions that reduce ambiguity before writers, designers, and developers create downstream work.',
      'When titles, categories, estimated reading time, image intent, and call-to-action patterns are part of the model, teams stop re-litigating every article template. Editorial velocity increases because the hardest decisions have already been made at the system layer.',
      'The same idea applies to front-end example apps. A blog example is not just cards and a detail page. It is a small but complete demonstration of how a product can scale from a handful of posts to a more serious publishing surface.',
    ],
  },
  {
    id: 3,
    slug: 'what-makes-a-learning-project-feel-professional',
    title: 'What makes a learning project feel professional',
    excerpt:
      'Most example projects fail because they stop at syntax. This one focuses on routing, data boundaries, reuse, and product-grade presentation.',
    category: 'Craft',
    author: 'Mara Stone',
    authorRole: 'Product Design Engineer',
    date: '2026-01-28',
    readTime: '6 min read',
    featured: false,
    hero:
      'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Learning', 'Vue', 'Senior mindset'],
    metrics: {
      views: '6.1K',
      shares: 75,
    },
    body: [
      'Professional example projects teach structure as much as syntax. They show where route logic lives, where content lives, how shared components are composed, and how visual hierarchy reinforces the product story.',
      'A useful example should survive change. If adding a category, a new view, or a richer hero section requires rewriting half the project, the example taught the wrong lesson.',
      'That is why this rebuild uses an intentional route tree, a small service layer, and a design system expressed through Tailwind utilities instead of scattered one-off styles.',
    ],
  },
  {
    id: 4,
    slug: 'designing-empty-states-that-teach-the-product',
    title: 'Designing empty states that teach the product',
    excerpt:
      'Empty states are not filler. They are often the clearest explanation of product intent that a user ever sees.',
    category: 'UX',
    author: 'June Holloway',
    authorRole: 'Content Strategist',
    date: '2025-12-11',
    readTime: '4 min read',
    featured: false,
    hero:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    tags: ['UX', 'Content Design', 'Product'],
    metrics: {
      views: '4.7K',
      shares: 41,
    },
    body: [
      'An empty state can either look apologetic or directional. Senior product work chooses direction. It tells users what belongs here, why it matters, and what step to take next.',
      'For example apps, empty states are useful because they force you to model the absence of data. That usually reveals whether your route view owns too much logic or whether your data service can support clear UI fallbacks.',
    ],
  },
  {
    id: 5,
    slug: 'a-better-way-to-stage-ui-examples',
    title: 'A better way to stage UI examples',
    excerpt:
      'Instead of building disconnected demos, stage examples as product slices that can evolve into real features.',
    category: 'Workflow',
    author: 'Ari Vega',
    authorRole: 'Editorial Systems Lead',
    date: '2025-11-05',
    readTime: '5 min read',
    featured: false,
    hero:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    tags: ['Examples', 'Process', 'Scaling'],
    metrics: {
      views: '5.4K',
      shares: 58,
    },
    body: [
      'Disconnected demos are easy to start and hard to trust. They prove that a widget can render, but they do not prove that a product slice can hold up across navigation, content variation, and longer-term maintenance.',
      'A routed blog example is useful because it gives you list views, detail views, shared navigation, metadata, related content, and a reason to model asynchronous fetching even when the source is local.',
    ],
  },
  {
    id: 6,
    slug: 'the-case-for-mock-services-over-inline-data',
    title: 'The case for mock services over inline data',
    excerpt:
      'If you already know a real API is coming, a thin service layer keeps your Vue views cleaner and your migration path shorter.',
    category: 'Architecture',
    author: 'June Holloway',
    authorRole: 'Content Strategist',
    date: '2025-09-19',
    readTime: '6 min read',
    featured: false,
    hero:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
    tags: ['Mock API', 'Data', 'Vue'],
    metrics: {
      views: '7.2K',
      shares: 88,
    },
    body: [
      'Inline arrays inside components feel convenient until a second view needs the same content. Then duplication starts. After that, transformation logic leaks across pages.',
      'A small service layer gives you a stable seam. Today it returns promises from arrays. Tomorrow it can call json-server or a real backend without forcing every view to change shape.',
      'That is why this project treats local data as a mock backend instead of treating Vue components as storage.',
    ],
  },
]
