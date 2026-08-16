import Image from "next/image";
import { formatCount, type Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  const { author } = post;

  return (
    <article className="rounded-xl border border-black/10 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Header */}
      <header className="flex items-start gap-3 p-4 pb-2">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
          style={{ backgroundColor: author.color }}
          aria-hidden="true"
        >
          {author.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <h3 className="truncate text-sm font-semibold text-zinc-900">
              {author.name}
            </h3>
            <span className="text-xs text-zinc-500">· {post.time}</span>
          </div>
          <p className="truncate text-xs text-zinc-500">{author.headline}</p>
        </div>
        <button
          type="button"
          aria-label="More options"
          className="rounded-full p-1.5 text-zinc-500 hover:bg-zinc-100"
        >
          <MoreIcon />
        </button>
      </header>

      {/* Content */}
      <div className="px-4 pb-2">
        <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-800">
          {post.content}
        </p>
      </div>

      {/* Image */}
      {post.image && (
        <div className="relative w-full bg-zinc-100">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            className="h-auto w-full"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center justify-between border-t border-black/10 px-4 py-2 text-xs text-zinc-500">
        <span className="flex items-center gap-1">
          <span className="text-[#0a66c2]">👍</span>
          {formatCount(post.likes)}
        </span>
        <span>
          {formatCount(post.comments)} comments · {formatCount(post.reposts)}{" "}
          reposts
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-around border-t border-black/10 px-2 py-1.5">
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
      className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold text-zinc-600 hover:bg-zinc-100"
    >
      {icon}
      {label}
    </button>
  );
}

function LikeIcon() {
  return (
    <svg
      width="18"
      height="18"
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
      width="18"
      height="18"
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
      width="18"
      height="18"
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
      width="18"
      height="18"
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
