import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "8rem 2rem", textAlign: "center" }}>
      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "5rem", fontWeight: 700, color: "var(--border)", marginBottom: "1rem" }}>404</p>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "var(--ink)", marginBottom: "1rem" }}>Page not found</h1>
      <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>The page you're looking for doesn't exist or has been moved.</p>
      <Link href="/" style={{ display: "inline-flex", padding: "0.75rem 1.5rem", background: "var(--ink)", color: "var(--parchment)", borderRadius: "8px", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>
        Back to Home
      </Link>
    </div>
  );
}
