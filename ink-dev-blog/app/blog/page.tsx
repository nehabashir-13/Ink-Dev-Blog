import { getAllPosts, getAllTags } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "All posts from Ink·Dev",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "4rem 2rem",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "3rem" }}>
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.75rem",
            color: "var(--accent)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "0.75rem",
          }}
        >
          All Writing
        </p>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 700,
            color: "var(--ink)",
            marginBottom: "1rem",
          }}
        >
          The Blog
        </h1>
        <p style={{ color: "var(--muted)", maxWidth: "560px", lineHeight: 1.7 }}>
          {posts.length} post{posts.length !== 1 ? "s" : ""} on web development,
          clean code, and the craft of building software.
        </p>
      </div>

      {/* Tag filter */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.5rem",
          marginBottom: "3rem",
          paddingBottom: "2rem",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <Link
          href="/blog"
          style={{
            padding: "0.35rem 0.9rem",
            background: "var(--ink)",
            color: "var(--parchment)",
            borderRadius: "999px",
            fontSize: "0.75rem",
            fontFamily: "'JetBrains Mono', monospace",
            textDecoration: "none",
          }}
        >
          All
        </Link>
        {tags.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${tag.toLowerCase().replace(/\s+/g, "-")}`}
            className="tag-pill"
          >
            {tag}
          </Link>
        ))}
      </div>

      {/* Posts grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.75rem",
        }}
      >
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {posts.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "5rem 0",
            color: "var(--muted)",
          }}
        >
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.5rem",
              marginBottom: "0.5rem",
            }}
          >
            No posts yet
          </p>
          <p style={{ fontSize: "0.875rem" }}>
            Add MDX files to content/posts/ to get started.
          </p>
        </div>
      )}
    </div>
  );
}
