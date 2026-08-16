export interface PostAuthor {
  name: string;
  headline: string;
  initials: string;
  color: string;
}

export interface PostImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Post {
  id: string;
  author: PostAuthor;
  time: string;
  content: string;
  image?: PostImage;
  likes: number;
  comments: number;
  reposts: number;
}

export const posts: Post[] = [
  {
    id: "p1",
    author: {
      name: "Sarah Chen",
      headline: "Product Designer · Figma · 12k followers",
      initials: "SC",
      color: "#0a66c2",
    },
    time: "2h",
    content: `Just shipped our new design system to production 🎉

After 6 months of iterating with the engineering team, we've unified 40+ components into a single token-driven library. Here's what made the biggest difference:

• Tokens first, components second
• Every component documented with a live playground
• Weekly "design office hours" to catch drift early

Design systems are a product, not a project. Treat them that way.`,
    likes: 1842,
    comments: 213,
    reposts: 96,
  },
  {
    id: "p2",
    author: {
      name: "Marcus Rivera",
      headline: "Frontend Engineer · React & Next.js",
      initials: "MR",
      color: "#7c3aed",
    },
    time: "4h",
    content: `React Server Components finally clicked for me when I stopped thinking of them as "faster rendering" and started thinking of them as "data flows to the component, not the other way around."

Async components that fetch their own data = massively simpler code. No more prop drilling loading states.

Hot take: most apps don't need a state management library anymore.`,
    image: {
      src: "https://picsum.photos/seed/react-19/800/600",
      width: 800,
      height: 600,
      alt: "Code editor showing React server components",
    },
    likes: 3271,
    comments: 489,
    reposts: 402,
  },
  {
    id: "p3",
    author: {
      name: "Aisha Khan",
      headline: "Engineering Manager · Building high-trust teams",
      initials: "AK",
      color: "#059669",
    },
    time: "6h",
    content: `The best 1:1 question I've ever been asked by a manager:

"What would make this job impossible to leave?"

Not "are you happy?" (too binary). Not "what can I do better?" (puts it all on me).

That one question opened a conversation that completely changed the trajectory of my career. We mapped out growth, ownership, and comp in one sitting.

Great managers ask questions that assume you're staying — and help you stay for the right reasons.`,
    likes: 5210,
    comments: 341,
    reposts: 618,
  },
  {
    id: "p4",
    author: {
      name: "David Okafor",
      headline: "Photographer & Content Creator",
      initials: "DO",
      color: "#ea580c",
    },
    time: "8h",
    content: `Golden hour in the city never disappoints. Shot this from a rooftop at 6:47am — no filters, just good light. 🌇`,
    image: {
      src: "https://picsum.photos/seed/city-golden/600/900",
      width: 600,
      height: 900,
      alt: "City skyline at golden hour",
    },
    likes: 9843,
    comments: 512,
    reposts: 127,
  },
  {
    id: "p5",
    author: {
      name: "Emma Johnson",
      headline: "Tech Recruiter · 50k+ placements",
      initials: "EJ",
      color: "#be185d",
    },
    time: "10h",
    content: `Unpopular opinion: your resume should be ONE page.

I review 200+ resumes a week. The ones that get interviews are scannable in 15 seconds. The ones that don't? 4 pages of keywords and a wall of text.

Your resume is a trailer, not the movie. Make them want to interview you.`,
    likes: 11203,
    comments: 834,
    reposts: 720,
  },
  {
    id: "p6",
    author: {
      name: "Liam Patel",
      headline: "Data Scientist · ML @ Scale",
      initials: "LP",
      color: "#0d9488",
    },
    time: "12h",
    content: `Spent the weekend visualizing our model's feature importance for the exec review. Sometimes a picture really is worth a thousand tables.`,
    image: {
      src: "https://picsum.photos/seed/data-viz/800/800",
      width: 800,
      height: 800,
      alt: "Feature importance chart",
    },
    likes: 2431,
    comments: 178,
    reposts: 84,
  },
  {
    id: "p7",
    author: {
      name: "Priya Sharma",
      headline: "Founder · Building in public",
      initials: "PS",
      color: "#4f46e5",
    },
    time: "1d",
    content: `Month 9 of building in public.

Revenue: $4.2k MRR (up from $800)
Churn: 1.8%
Team: still just me + 2 contractors

Last month I almost quit. This month I'm glad I didn't. Consistency compounds.`,
    likes: 15234,
    comments: 1002,
    reposts: 855,
  },
  {
    id: "p8",
    author: {
      name: "Tom Becker",
      headline: "UI/UX Designer · Design for accessibility",
      initials: "TB",
      color: "#b45309",
    },
    time: "1d",
    content: `Accessibility isn't a checkbox at the end of a project. It's a design decision made in every frame.

A quick self-review I run before every handoff:

• Is text contrast ≥ 4.5:1?
• Can I complete every flow with a keyboard?
• Do images have meaningful alt text?
• Is focus visible everywhere?

Run it on your next screen. I bet you'll catch something.`,
    image: {
      src: "https://picsum.photos/seed/a11y/700/1000",
      width: 700,
      height: 1000,
      alt: "Accessibility checklist on a design",
    },
    likes: 3478,
    comments: 261,
    reposts: 194,
  },
  {
    id: "p9",
    author: {
      name: "Nina Rodriguez",
      headline: "Career Coach · Helping you level up",
      initials: "NR",
      color: "#0369a1",
    },
    time: "2d",
    content: `You don't need to be an expert to apply for a job.

You need to be able to learn it faster than anyone else who applies.

Hiring managers hire for trajectory, not just current skill. Show them how you learn, and the skills will follow.`,
    likes: 6210,
    comments: 407,
    reposts: 388,
  },
  {
    id: "p10",
    author: {
      name: "James Wu",
      headline: "Cloud Architect · AWS / Kubernetes",
      initials: "JW",
      color: "#7c2d12",
    },
    time: "2d",
    content: `Migrated our monolith to microservices. AMA. 😅

(Yes, we regret some of it. No, we're not going back. The scaling story alone was worth it.)`,
    image: {
      src: "https://picsum.photos/seed/cloud/800/450",
      width: 800,
      height: 450,
      alt: "Cloud architecture diagram",
    },
    likes: 1890,
    comments: 623,
    reposts: 141,
  },
  {
    id: "p11",
    author: {
      name: "Fatima Ali",
      headline: "Marketing Lead · Growth @ B2B SaaS",
      initials: "FA",
      color: "#9d174d",
    },
    time: "3d",
    content: `We doubled organic traffic in 90 days. No paid ads, no link buying.

Just 3 things:

1. We wrote for search intent, not keywords.
2. We refreshed our top 10 decaying posts.
3. We started internal linking like it actually matters (it does).

Content marketing is a flywheel, not a campaign.`,
    likes: 4021,
    comments: 289,
    reposts: 212,
  },
  {
    id: "p12",
    author: {
      name: "Carlos Mendez",
      headline: "Software Engineer · Open source contributor",
      initials: "CM",
      color: "#15803d",
    },
    time: "3d",
    content: `Shipped my first meaningful open-source PR this week 🚀

It was a 6-line fix. But the maintainers were kind, the review taught me more than a month of tutorials, and now I'm hooked.

To everyone lurking in issues: your first PR is closer than you think.`,
    image: {
      src: "https://picsum.photos/seed/oss/800/800",
      width: 800,
      height: 800,
      alt: "Open source pull request",
    },
    likes: 5123,
    comments: 344,
    reposts: 276,
  },
];

export function formatCount(n: number): string {
  if (n >= 1_000_000) {
    return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (n >= 1_000) {
    return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return n.toString();
}
