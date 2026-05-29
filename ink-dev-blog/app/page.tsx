import Link from "next/link";
import { getAllPosts, getFeaturedPosts } from "@/lib/posts";
import { PostCard, FeaturedPostCard } from "@/components/PostCard";
import { ArrowRight, Sparkles, BookOpen, Tag } from "lucide-react";

export default function HomePage() {
  const featured = getFeaturedPosts();
  const allPosts = getAllPosts();
  const recent = allPosts.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "5rem 2rem 3rem",
          textAlign: "center",
        }}
      >
        <div
          className="animate-fade-up"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "var(--accent-pale)",
            color: "var(--accent)",
            padding: "0.35rem 1rem",
            borderRadius: "999px",
            fontSize: "0.8rem",
            fontWeight: 600,
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            marginBottom: "1.75rem",
          }}
        >
          <Sparkles size={13} />
          Developer Writing, Thoughtfully Crafted
        </div>

        <h1
          className="animate-fade-up delay-100"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 700,
            color: "var(--ink)",
            lineHeight: 1.1,
            marginBottom: "1.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          Where Code Meets{" "}
          <span
            style={{
              color: "var(--accent)",
              fontStyle: "italic",
            }}
          >
            Clarity
          </span>
        </h1>

        <p
          className="animate-fade-up delay-200"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1.15rem",
            color: "var(--muted)",
            maxWidth: "600px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.75,
          }}
        >
          Ink·Dev is a blog about web development, clean code, and the craft of
          building software — written for developers who care about their work.
        </p>

        <div
          className="animate-fade-up delay-300"
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/blog"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.75rem",
              background: "var(--ink)",
              color: "var(--parchment)",
              borderRadius: "10px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.95rem",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            <BookOpen size={16} />
            Browse All Posts
          </Link>
          <Link
            href="/tags"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.75rem",
              background: "transparent",
              color: "var(--ink)",
              border: "1.5px solid var(--border)",
              borderRadius: "10px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.95rem",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            <Tag size={16} />
            Explore Topics
          </Link>
        </div>
      </section>

      {/* Decorative divider */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto 4rem",
          padding: "0 2rem",
          display: "flex",
          alignItems: "center",
          gap: "1.5rem",
        }}
      >
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.7rem",
            color: "var(--muted)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Featured Posts
        </span>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>

      {/* Featured Posts */}
      {featured.length > 0 && (
        <section
          style={{
            maxWidth: "1200px",
            margin: "0 auto 5rem",
            padding: "0 2rem",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
          }}
        >
          {featured.map((post) => (
            <FeaturedPostCard key={post.slug} post={post} />
          ))}
        </section>
      )}

      {/* Recent Posts */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 2rem 5rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "2rem",
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.75rem",
              fontWeight: 700,
              color: "var(--ink)",
            }}
          >
            Recent Posts
          </h2>
          <Link
            href="/blog"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.3rem",
              color: "var(--accent)",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: 500,
            }}
          >
            All posts <ArrowRight size={15} />
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {recent.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section
        style={{
          background: "var(--ink)",
          padding: "5rem 2rem",
        }}
      >
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "2.25rem",
              fontWeight: 700,
              color: "var(--parchment)",
              marginBottom: "1rem",
            }}
          >
            Stay in the loop
          </h2>
          <p
            style={{
              color: "#999",
              lineHeight: 1.8,
              marginBottom: "2rem",
              fontSize: "1rem",
            }}
          >
            Get new posts delivered to your inbox. No spam, no noise — just
            thoughtful writing about web development.
          </p>
          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              maxWidth: "400px",
              margin: "0 auto",
            }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                flex: 1,
                padding: "0.75rem 1rem",
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                borderRadius: "8px",
                color: "var(--parchment)",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem",
                outline: "none",
              }}
            />
            <button
              style={{
                padding: "0.75rem 1.25rem",
                background: "var(--accent)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem",
                fontWeight: 500,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
