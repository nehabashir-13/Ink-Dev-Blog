import type { Metadata } from "next";
import { PenLine, Code2, Globe, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "About Ink·Dev blog",
};

export default function AboutPage() {
  return (
    <div style={{ maxWidth: "780px", margin: "0 auto", padding: "4rem 2rem 6rem" }}>
      {/* Header */}
      <div style={{ marginBottom: "3.5rem" }}>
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
          About this Blog
        </p>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 700,
            color: "var(--ink)",
            marginBottom: "1.5rem",
            lineHeight: 1.15,
          }}
        >
          Ink·Dev is where code meets{" "}
          <span style={{ color: "var(--accent)", fontStyle: "italic" }}>
            craft
          </span>
        </h1>
        <p
          style={{
            color: "var(--muted)",
            lineHeight: 1.85,
            fontSize: "1.05rem",
          }}
        >
          This blog exists because good writing and good code share more in
          common than people think. Both require clarity, intention, and
          revision. Both are read by other humans. Both leave a lasting
          impression when done well.
        </p>
      </div>

      {/* Mission cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          marginBottom: "3.5rem",
        }}
        className="about-grid"
      >
        {[
          {
            Icon: PenLine,
            title: "Thoughtful Writing",
            desc: "Every post is drafted, revised, and edited — not AI-generated filler.",
          },
          {
            Icon: Code2,
            title: "Real Code",
            desc: "Examples you can copy, run, and learn from. No pseudocode handwaving.",
          },
          {
            Icon: Globe,
            title: "Open Web",
            desc: "We believe in an open, accessible, performant web. So we write about building it.",
          },
          {
            Icon: BookOpen,
            title: "Built on MDX",
            desc: "Posts are MDX files — simple, portable, and fully version controlled.",
          },
        ].map(({ Icon, title, desc }) => (
          <div
            key={title}
            style={{
              background: "white",
              border: "1px solid var(--border)",
              borderRadius: "14px",
              padding: "1.5rem",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                background: "var(--accent-pale)",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1rem",
              }}
            >
              <Icon size={18} color="var(--accent)" />
            </div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.05rem",
                fontWeight: 600,
                color: "var(--ink)",
                marginBottom: "0.5rem",
              }}
            >
              {title}
            </h3>
            <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.7 }}>
              {desc}
            </p>
          </div>
        ))}
      </div>

      {/* Tech stack */}
      <div
        style={{
          background: "var(--ink)",
          borderRadius: "16px",
          padding: "2.5rem",
          color: "var(--parchment)",
          marginBottom: "3rem",
        }}
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "1.5rem",
          }}
        >
          The Stack
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {[
            ["Framework", "Next.js 15 with App Router"],
            ["Content", "MDX with gray-matter frontmatter"],
            ["Styling", "CSS Custom Properties + Tailwind"],
            ["Typography", "Playfair Display + DM Sans + JetBrains Mono"],
            ["Deployment", "Vercel (one-click deploy)"],
            ["Code Highlighting", "rehype-highlight with github-dark theme"],
          ].map(([key, value]) => (
            <div
              key={key}
              style={{
                display: "flex",
                gap: "1.5rem",
                alignItems: "baseline",
                paddingBottom: "0.75rem",
                borderBottom: "1px solid #1e1e1e",
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.75rem",
                  color: "#888",
                  minWidth: "130px",
                  letterSpacing: "0.05em",
                }}
              >
                {key}
              </span>
              <span style={{ fontSize: "0.9rem", color: "var(--parchment)" }}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p style={{ color: "var(--muted)", lineHeight: 1.85, fontSize: "1rem" }}>
        Ink·Dev is a template. Fork it, make it yours, and start writing. The
        only thing missing is your ideas.
      </p>

      <style>{`
        @media (max-width: 640px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
