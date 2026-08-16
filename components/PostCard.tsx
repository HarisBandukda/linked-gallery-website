import Image from "next/image";
import { formatCount, type Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  const { author } = post;

  return (
    <article className="flex max-h-[calc(100svh-8rem)] w-full max-w-[660px] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl">
      {/* Header (pinned) */}
      <header className="flex shrink-0 items-start gap-3 p-5 pb-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-base font-bold text-white"
          style={{ backgroundColor: author.color }}
          aria-hidden="true"
        >
          {author.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-1">
            <h3 className="truncate text-base font-semibold text-zinc-900">
              {author.name}
            </h3>
            <span className="text-sm text-zinc-500">· {post.time}</span>
          </div>
          <p className="truncate text-sm text-zinc-500">{author.headline}</p>
        </div>
        <button
          type="button"
          aria-label="More options"
          className="rounded-full p-1.5 text-zinc-500 hover:bg-zinc-100"
        >
          <MoreIcon />
        </button>
      </header>

      {/* Body (scrolls if the post is taller than the screen) */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="px-5 pb-3">
          <p className="whitespace-pre-line text-[15px] leading-relaxed text-zinc-800">
            {post.content}
          </p>
        </div>

        {post.image && (
          <div className="relative h-[40svh] max-h-[440px] w-full overflow-hidden bg-zinc-100">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>

      {/* Stats (pinned) */}
      <div className="flex shrink-0 items-center justify-between border-t border-black/10 px-5 py-3 text-sm text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="text-[#0a66c2]">👍</span>
          {formatCount(post.likes)}
        </span>
        <span>
          {formatCount(post.comments)} comments · {formatCount(post.reposts)}{" "}
          reposts
        </span>
      </div>

      {/* Actions (pinned) */}
      <div className="flex shrink-0 items-center justify-around border-t border-black/10 px-2 py-2">
        <ActionButton icon={<LikeIcon />} label="Like" />
        <ActionButton icon={<CommentIcon />} label="Comment" />
        <ActionButton icon={<RepostIcon />} label="Repost" />
        <ActionButton icon={<SendIcon />} label="Send" />
      </div>
    </article>
  );
}

function ActionButton({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      className="flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-semibold text-zinc-600 hover:bg-zinc-100"
    >
      {icon}
      {label}
    </button>
  );
}

function LikeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

function RepostIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v1a4 4 0 0 1-4 4H3" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
      <path d="m21.854 2.147-10.94 10.939" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="5" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="19" r="1.5" />
    </svg>
  );
}
