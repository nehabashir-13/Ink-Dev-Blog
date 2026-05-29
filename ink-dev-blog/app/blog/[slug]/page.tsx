import { getPostBySlug, getAllPostSlugs, getAllPosts } from "@/lib/posts";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, Tag } from "lucide-react";
import { PostCard } from "@/components/PostCard";
import type { Metadata } from "next";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = getPostBySlug(slug);
    return { title: post.title, description: post.excerpt };
  } catch {
    return { title: "Post Not Found" };
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  const allPosts = getAllPosts();
  const related = allPosts
    .filter(
      (p) =>
        p.slug !== slug &&
        p.tags.some((t) => post.tags.includes(t))
    )
    .slice(0, 2);

  return (
    <>
      {/* Cover image */}
      {post.coverImage && (
        <div
          style={{
            width: "100%",
            height: "440px",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <img
            src={post.coverImage}
            alt={post.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, transparent 40%, var(--parchment) 100%)",
            }}
          />
        </div>
      )}

      <div
        style={{
          maxWidth: "780px",
          margin: "0 auto",
          padding: post.coverImage ? "0 2rem 5rem" : "4rem 2rem 5rem",
          marginTop: post.coverImage ? "-60px" : "0",
          position: "relative",
        }}
      >
        {/* Back link */}
        <Link
          href="/blog"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            color: "var(--muted)",
            textDecoration: "none",
            fontSize: "0.85rem",
            fontFamily: "'DM Sans', sans-serif",
            marginBottom: "2rem",
            transition: "color 0.2s",
          }}
        >
          <ArrowLeft size={15} />
          Back to Blog
        </Link>

        {/* Tags */}
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            flexWrap: "wrap",
            marginBottom: "1.25rem",
          }}
        >
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/tags/${tag.toLowerCase().replace(/\s+/g, "-")}`}
              className="tag-pill"
            >
              <Tag size={11} style={{ marginRight: "0.2rem" }} />
              {tag}
            </Link>
          ))}
        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 700,
            color: "var(--ink)",
            lineHeight: 1.15,
            marginBottom: "1.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          {post.title}
        </h1>

        {/* Meta */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
            padding: "1.25rem 0",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
            marginBottom: "3rem",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "var(--ink)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--parchment)",
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: "0.9rem",
              }}
            >
              {post.author.charAt(0)}
            </div>
            <div>
              <p
                style={{
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  color: "var(--ink)",
                }}
              >
                {post.author}
              </p>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "var(--muted)",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                Author
              </p>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "1.25rem",
              color: "var(--muted)",
              fontSize: "0.8rem",
              fontFamily: "'JetBrains Mono', monospace",
              marginLeft: "auto",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <Calendar size={13} />
              {formatDate(post.date)}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <Clock size={13} />
              {post.readingTime}
            </span>
          </div>
        </div>

        {/* MDX Content */}
        <article className="prose-ink">
          <MDXRemote
            source={post.content}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug, rehypeHighlight],
              },
            }}
          />
        </article>

        {/* Tags footer */}
        <div
          style={{
            marginTop: "3rem",
            padding: "1.5rem",
            background: "var(--parchment-warm)",
            borderRadius: "12px",
            border: "1px solid var(--border)",
          }}
        >
          <p
            style={{
              fontSize: "0.8rem",
              fontFamily: "'JetBrains Mono', monospace",
              color: "var(--muted)",
              marginBottom: "0.75rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Filed under
          </p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${tag.toLowerCase().replace(/\s+/g, "-")}`}
                className="tag-pill"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {related.length > 0 && (
        <section
          style={{
            background: "var(--parchment-warm)",
            borderTop: "1px solid var(--border)",
            padding: "4rem 2rem",
          }}
        >
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.6rem",
                fontWeight: 700,
                color: "var(--ink)",
                marginBottom: "2rem",
              }}
            >
              Related Posts
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
