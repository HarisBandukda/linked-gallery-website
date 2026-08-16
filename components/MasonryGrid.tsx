import type { ReactNode } from "react";

/**
 * Dependency-free masonry layout using CSS multi-columns.
 * Cards fill column-by-column (top-to-bottom), which keeps the
 * vertical flow tight while staying fully responsive.
 */
export default function MasonryGrid({ children }: { children: ReactNode }) {
  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
      {children}
    </div>
  );
}
