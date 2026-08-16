import MasonryGrid from "@/components/MasonryGrid";
import PostCard from "@/components/PostCard";
import { posts } from "@/lib/posts";

export default function Home() {
  return (
    <div className="min-h-full bg-[#f3f2ef]">
      {/* Top nav */}
      <nav className="sticky top-0 z-10 border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded bg-[#0a66c2] text-lg font-bold text-white">
            in
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-base font-semibold text-zinc-900">
              LinkedIn Post Gallery
            </h1>
            <p className="hidden truncate text-xs text-zinc-500 sm:block">
              A masonry feed of the conversations shaping work
            </p>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-[#edf3f8] px-4 py-1.5 text-sm text-zinc-600 md:flex">
            <SearchIcon />
            <span>Search</span>
          </div>
        </div>
      </nav>

      {/* Feed */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900">Latest posts</h2>
            <p className="text-sm text-zinc-500">
              {posts.length} posts · updated just now
            </p>
          </div>
        </div>

        <MasonryGrid>
          {posts.map((post) => (
            <div key={post.id} className="mb-5 break-inside-avoid">
              <PostCard post={post} />
            </div>
          ))}
        </MasonryGrid>
      </main>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
