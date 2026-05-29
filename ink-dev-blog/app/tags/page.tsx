import { getAllPosts, getAllTags } from "@/lib/posts";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Topics",
  description: "Browse posts by topic",
};

export default function TagsPage() {
  const tags = getAllTags();
  const posts = getAllPosts();

  function getTagCount(tag: string) {
    return posts.filter((p) =>
      p.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
    ).length;
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "4rem 2rem" }}>
      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
        Browse by Topic
      </p>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, color: "var(--ink)", marginBottom: "0.75rem" }}>
        All Tags
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: "3rem", lineHeight: 1.7 }}>
        {tags.length} topics across {posts.length} posts.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
        {tags.map((tag) => {
          const count = getTagCount(tag);
          return (
            <Link
              key={tag}
              href={`/tags/${tag.toLowerCase().replace(/\s+/g, "-")}`}
              className="tag-card"
            >
              <span className="tag-card-name">{tag}</span>
              <span className="tag-card-count">{count}</span>
            </Link>
          );
        })}
      </div>

      <style>{`
        .tag-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          background: white;
          border-radius: 12px;
          border: 1px solid var(--border);
          text-decoration: none;
          transition: all 0.2s;
        }
        .tag-card:hover {
          border-color: var(--accent);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(200,75,49,0.1);
        }
        .tag-card-name {
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          color: var(--ink);
          font-size: 0.95rem;
        }
        .tag-card-count {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          color: var(--muted);
          background: var(--parchment-warm);
          padding: 0.2rem 0.6rem;
          border-radius: 999px;
        }
      `}</style>
    </div>
  );
}
