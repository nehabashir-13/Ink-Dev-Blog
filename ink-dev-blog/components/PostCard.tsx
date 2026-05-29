import Link from "next/link";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import type { PostMeta } from "@/types/post";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
      <article className="post-card" style={{ background: "white", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--border)", height: "100%", display: "flex", flexDirection: "column" }}>
        {post.coverImage && (
          <div style={{ height: "200px", overflow: "hidden" }}>
            <img src={post.coverImage} alt={post.title} className="card-img" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }} />
          </div>
        )}
        <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
            {post.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="tag-pill">{tag}</span>
            ))}
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", lineHeight: 1.35, marginBottom: "0.75rem" }}>{post.title}</h2>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.7, flex: 1, marginBottom: "1.25rem" }}>{post.excerpt}</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "1rem", borderTop: "1px solid var(--border)" }}>
            <div style={{ display: "flex", gap: "1rem", color: "var(--muted)", fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><Calendar size={12} />{formatDate(post.date)}</span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><Clock size={12} />{post.readingTime}</span>
            </div>
            <span style={{ display: "flex", alignItems: "center", gap: "0.2rem", color: "var(--accent)", fontSize: "0.8rem", fontWeight: 500 }}>Read <ArrowRight size={14} /></span>
          </div>
        </div>
      </article>
      <style>{`.post-card { transition: transform 0.3s ease, box-shadow 0.3s ease; } .post-card:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,0,0,0.1); } .post-card:hover .card-img { transform: scale(1.05); }`}</style>
    </Link>
  );
}

export function FeaturedPostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
      <article className="featured-card" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", background: "white", borderRadius: "20px", overflow: "hidden", border: "1px solid var(--border)", minHeight: "360px" }}>
        {post.coverImage && (
          <div style={{ overflow: "hidden" }}>
            <img src={post.coverImage} alt={post.title} className="featured-img" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }} />
          </div>
        )}
        <div style={{ padding: "2.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "var(--accent-pale)", color: "var(--accent)", padding: "0.3rem 0.75rem", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 600, marginBottom: "1rem", width: "fit-content", letterSpacing: "0.05em", textTransform: "uppercase" }}>★ Featured</div>
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "1rem" }}>
            {post.tags.slice(0, 3).map((tag) => (<span key={tag} className="tag-pill">{tag}</span>))}
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", fontWeight: 700, color: "var(--ink)", lineHeight: 1.25, marginBottom: "1rem" }}>{post.title}</h2>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>{post.excerpt}</p>
          <div style={{ display: "flex", gap: "1rem", color: "var(--muted)", fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace", marginBottom: "1.5rem" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><Calendar size={12} />{formatDate(post.date)}</span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><Clock size={12} />{post.readingTime}</span>
          </div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "var(--ink)", color: "var(--parchment)", padding: "0.6rem 1.25rem", borderRadius: "8px", fontSize: "0.85rem", fontWeight: 500, width: "fit-content" }}>Read Article <ArrowRight size={15} /></span>
        </div>
      </article>
      <style>{`.featured-card { transition: transform 0.3s ease, box-shadow 0.3s ease; } .featured-card:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,0,0,0.1); } .featured-card:hover .featured-img { transform: scale(1.05); } @media (max-width: 768px) { .featured-card { grid-template-columns: 1fr !important; } }`}</style>
    </Link>
  );
}
