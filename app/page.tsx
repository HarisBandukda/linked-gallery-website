import PostCard from "@/components/PostCard";
import GalleryNav from "@/components/GalleryNav";
import { posts } from "@/lib/posts";

export default function Home() {
  return (
    <div className="relative h-svh overflow-hidden bg-[#f3f2ef]">
      <GalleryNav total={posts.length} />

      <main
        id="gallery-scroller"
        className="h-full snap-y snap-mandatory overflow-y-scroll overscroll-contain"
      >
        {posts.map((post, i) => (
          <section
            key={post.id}
            data-post={i}
            className="flex h-svh snap-start items-center justify-center px-4 py-16"
          >
            <PostCard post={post} />
          </section>
        ))}
      </main>
    </div>
  );
}
