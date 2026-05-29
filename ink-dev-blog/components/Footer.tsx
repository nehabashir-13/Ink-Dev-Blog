import Link from "next/link";
import { PenLine, GitBranch, Send, Rss } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "var(--ink)", color: "var(--parchment)", marginTop: "6rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "4rem 2rem 2rem" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
              <div style={{ width: "32px", height: "32px", background: "var(--accent)", borderRadius: "7px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <PenLine size={15} color="white" />
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700 }}>Ink·Dev</span>
            </div>
            <p style={{ color: "#aaa", fontSize: "0.875rem", lineHeight: 1.8, maxWidth: "260px" }}>
              A developer blog where ideas flow like ink — honest, clear, and crafted with care.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem" }}>
              {[GitBranch, Send, Rss].map((Icon, i) => (
                <a key={i} href="#" className="social-icon">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 600, marginBottom: "1.25rem" }}>Explore</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {[{ href: "/", label: "Home" }, { href: "/blog", label: "All Posts" }, { href: "/tags", label: "Tags" }, { href: "/about", label: "About" }].map(({ href, label }) => (
                <Link key={href} href={href} className="footer-link">{label}</Link>
              ))}
            </div>
          </div>

          {/* Topics */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 600, marginBottom: "1.25rem" }}>Topics</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {["Next.js", "MDX", "CSS", "TypeScript", "Web Dev", "Clean Code"].map((tag) => (
                <Link key={tag} href={`/tags/${tag.toLowerCase().replace(/\s+/g, "-")}`} className="footer-tag">{tag}</Link>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #1e1e1e", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ color: "#555", fontSize: "0.8rem" }}>© 2026 Ink·Dev. Built with Next.js & MDX.</p>
          <p style={{ color: "#555", fontSize: "0.8rem", fontFamily: "'JetBrains Mono', monospace" }}>Made with ♥ for developers</p>
        </div>
      </div>

      <style>{`
        .footer-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 3rem; margin-bottom: 3rem; }
        @media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr !important; gap: 2rem !important; } }
        .social-icon { width: 34px; height: 34px; background: #1e1e1e; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #888; transition: all 0.2s; text-decoration: none; }
        .social-icon:hover { background: var(--accent); color: white; }
        .footer-link { color: #888; text-decoration: none; font-size: 0.875rem; font-family: 'DM Sans', sans-serif; transition: color 0.2s; }
        .footer-link:hover { color: var(--parchment); }
        .footer-tag { padding: 0.2rem 0.65rem; background: #1e1e1e; border-radius: 999px; font-size: 0.75rem; font-family: 'JetBrains Mono', monospace; color: #888; text-decoration: none; transition: all 0.2s; }
        .footer-tag:hover { background: var(--accent); color: white; }
      `}</style>
    </footer>
  );
}
