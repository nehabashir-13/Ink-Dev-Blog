import { getAllPosts, getAllTags } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

type Props = { params: Promise<{ tag: string }> };

export async function generateStaticParams() {
  return getAllTags().map((tag) => ({
    tag: tag.toLowerCase().replace(/\s+/g, "-"),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `#${tag}`,
    description: `Posts tagged with ${tag}`,
  };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;

  const allPosts = getAllPosts();
  const filteredPosts = allPosts.filter((p) =>
    p.tags
      .map((t) => t.toLowerCase().replace(/\s+/g, "-"))
      .includes(tag.toLowerCase())
  );

  const displayTag = filteredPosts[0]?.tags.find(
    (t) => t.toLowerCase().replace(/\s+/g, "-") === tag
  ) ?? tag;

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "4rem 2rem",
      }}
    >
      <Link
        href="/tags"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          color: "var(--muted)",
          textDecoration: "none",
          fontSize: "0.85rem",
          marginBottom: "2rem",
        }}
      >
        <ArrowLeft size={15} />
        All Tags
      </Link>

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
          Topic
        </p>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 700,
            color: "var(--ink)",
            marginBottom: "0.5rem",
          }}
        >
          #{displayTag}
        </h1>
        <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
          {filteredPosts.length} post{filteredPosts.length !== 1 ? "s" : ""}
        </p>
      </div>

      {filteredPosts.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1.75rem",
          }}
        >
          {filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p style={{ color: "var(--muted)" }}>No posts found for this tag.</p>
      )}
    </div>
  );
}
