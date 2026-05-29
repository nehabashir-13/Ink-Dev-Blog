"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, PenLine } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        borderBottom: "1px solid var(--border)",
        background: "rgba(250,248,244,0.92)",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: "34px",
              height: "34px",
              background: "var(--ink)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <PenLine size={16} color="var(--parchment)" strokeWidth={2.5} />
          </div>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.3rem",
              fontWeight: 700,
              color: "var(--ink)",
              letterSpacing: "-0.02em",
            }}
          >
            Ink<span style={{ color: "var(--accent)" }}>·</span>Dev
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          style={{ display: "flex", gap: "2rem", alignItems: "center" }}
          className="hidden-mobile"
        >
          {[
            { href: "/", label: "Home" },
            { href: "/blog", label: "Blog" },
            { href: "/tags", label: "Tags" },
            { href: "/about", label: "About" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem",
                fontWeight: 500,
                color: "var(--muted)",
                textDecoration: "none",
                letterSpacing: "0.01em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--ink)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--muted)")
              }
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Write button */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Link
            href="/blog"
            style={{
              padding: "0.45rem 1.1rem",
              background: "var(--ink)",
              color: "var(--parchment)",
              borderRadius: "8px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 500,
              textDecoration: "none",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.background = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.background = "var(--ink)")
            }
          >
            Read Posts
          </Link>

          {/* Mobile toggle */}
          <button
            className="show-mobile"
            onClick={() => setOpen(!open)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "none",
              color: "var(--ink)",
            }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            background: "var(--parchment)",
            borderTop: "1px solid var(--border)",
            padding: "1rem 2rem 1.5rem",
          }}
        >
          {[
            { href: "/", label: "Home" },
            { href: "/blog", label: "Blog" },
            { href: "/tags", label: "Tags" },
            { href: "/about", label: "About" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "0.75rem 0",
                borderBottom: "1px solid var(--border)",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1rem",
                color: "var(--ink)",
                textDecoration: "none",
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
