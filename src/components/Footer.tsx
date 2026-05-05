"use client";

const allLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Expertise", href: "#expertise" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/shaheer-ahmed",
    hoverColor: "#185FA5",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/Shaheer005",
    hoverColor: "#9ca3af",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:shaheer05ahmed@gmail.com",
    hoverColor: "#534AB7",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 8l10 7 10-7" />
      </svg>
    ),
  },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #080b10 0%, #050709 100%)",
        borderTop: "1px solid #1a2030",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top gradient fade */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "1px",
          background: "linear-gradient(90deg, transparent, #534AB7, #185FA5, #534AB7, transparent)",
        }}
      />

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "3.5rem 1.5rem 0" }}>

        {/* Brand center */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          {/* Shield logo */}
          <div style={{ display: "inline-flex", marginBottom: "1rem" }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z"
                fill="rgba(83,74,183,0.2)"
                stroke="#185FA5"
                strokeWidth="1.5"
              />
              <path
                d="M9 12l2 2 4-4"
                stroke="#185FA5"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h3
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#e2e8f0",
              fontFamily: "'Space Grotesk', sans-serif",
              marginBottom: "0.4rem",
            }}
          >
            Shaheer Ahmed
          </h3>
          <p style={{ fontSize: "14px", color: "#4a5060", marginBottom: "1.5rem" }}>
            Security Engineer &amp; Full-Stack Developer
          </p>

          {/* Social icons */}
          <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem" }}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  background: "rgba(26,31,46,0.8)",
                  border: "1px solid #2A2F3A",
                  color: "#4a5060",
                  textDecoration: "none",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.color = s.hoverColor;
                  el.style.borderColor = s.hoverColor;
                  el.style.transform = "translateY(-3px)";
                  el.style.boxShadow = `0 6px 16px ${s.hoverColor}33`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.color = "#4a5060";
                  el.style.borderColor = "#2A2F3A";
                  el.style.transform = "none";
                  el.style.boxShadow = "none";
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "#1a2030", marginBottom: "1.5rem" }} />

        {/* Nav links row */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "0",
            marginBottom: "2rem",
          }}
        >
          {allLinks.map((l, i) => (
            <span key={l.href} style={{ display: "flex", alignItems: "center" }}>
              <button
                onClick={() => scrollTo(l.href)}
                style={{
                  background: "none",
                  border: "none",
                  padding: "0.25rem 0.75rem",
                  fontSize: "13px",
                  color: "#4a5060",
                  cursor: "pointer",
                  fontFamily: "'Space Grotesk', sans-serif",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#185FA5")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#4a5060")}
              >
                {l.label}
              </button>
              {i < allLinks.length - 1 && (
                <span style={{ color: "#2A2F3A", fontSize: "12px", userSelect: "none" }}>|</span>
              )}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "#1a2030", marginBottom: "1.5rem" }} />

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
            paddingBottom: "1.75rem",
          }}
        >
          <p style={{ fontSize: "12px", color: "#2e3340" }}>
            © 2026 Shaheer Ahmed. All rights reserved.
          </p>
          <p style={{ fontSize: "12px", color: "#2e3340" }}>
            Built with{" "}
            <span style={{ color: "#3a4255" }}>Next.js</span>
            {" · "}
            <span style={{ color: "#3a4255" }}>TypeScript</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
