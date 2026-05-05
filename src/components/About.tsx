"use client";

export default function About() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      style={{
        background: "#0F1419",
        padding: "6rem 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background spotlight — ties both halves together */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "900px",
          height: "600px",
          background: "radial-gradient(ellipse, rgba(24,95,165,0.07) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        <div
          style={{
            display: "flex",
            gap: "5rem",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* ─── LEFT: text ─── */}
          <div style={{ flex: "1 1 400px", maxWidth: "580px" }}>
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 38px)",
                fontWeight: 700,
                color: "#ffffff",
                fontFamily: "'Space Grotesk', sans-serif",
                marginBottom: "0.5rem",
                lineHeight: 1.2,
              }}
            >
              About{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #185FA5, #7dd3fc)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Me
              </span>
            </h2>
            <div
              style={{
                width: "80px",
                height: "3px",
                background: "linear-gradient(90deg, #185FA5, #534AB7)",
                borderRadius: "2px",
                marginBottom: "2rem",
              }}
            />

            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.72)", lineHeight: 1.85, marginBottom: "1.25rem" }}>
              1,200+ hours in security and development — finding vulnerabilities before attackers do,
              building systems that scale, and helping teams understand threats before they become incidents.
            </p>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.65)", lineHeight: 1.85, marginBottom: "1.25rem" }}>
              If you&apos;re handling user data, you need someone who understands both the technical depth
              AND the business impact of a breach. Most breaches aren&apos;t due to bad tech — they&apos;re due
              to incomplete threat modeling. That&apos;s the gap I close.
            </p>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.6)", lineHeight: 1.85, marginBottom: "2rem" }}>
              Clients trust me because I deliver concrete results — Sentinel ships to the Edge Store,
              Moku-analyzer unifies 7 scanner adapters, and every system I&apos;ve secured stays secure.
            </p>

            {/* Currently focused */}
            <div style={{ marginBottom: "2.25rem" }}>
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#534AB7",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  marginBottom: "1rem",
                }}
              >
                Currently Focused On
              </p>
              {[
                "Building custom security tools (Sentinel, Moku-analyzer prove this)",
                "Helping startups secure their infrastructure before they scale",
                "Finding vulnerabilities in systems others thought were locked down",
                "Contributing to open-source security projects",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                    marginBottom: "0.65rem",
                  }}
                >
                  <span
                    style={{
                      color: "#0F6E56",
                      fontSize: "16px",
                      marginTop: "2px",
                      flexShrink: 0,
                      filter: "drop-shadow(0 0 4px #0F6E5688)",
                    }}
                  >
                    ✓
                  </span>
                  <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.58)", lineHeight: 1.6 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
              <a
                href="/ShaheerAhmed_CV.pdf"
                download
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "#185FA5",
                  color: "#fff",
                  fontSize: "14px",
                  fontWeight: 600,
                  padding: "0.85rem 1.75rem",
                  borderRadius: "8px",
                  textDecoration: "none",
                  transition: "all 0.25s ease",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#1050a0";
                  e.currentTarget.style.boxShadow = "0 4px 18px rgba(24,95,165,0.45)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#185FA5";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "none";
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download CV
              </a>

              <button
                onClick={() => scrollTo("contact")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "transparent",
                  color: "#534AB7",
                  fontSize: "14px",
                  fontWeight: 600,
                  padding: "0.85rem 1.75rem",
                  borderRadius: "8px",
                  border: "2px solid #534AB7",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#534AB7";
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 4px 18px rgba(83,74,183,0.35)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#534AB7";
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                </svg>
                Let&apos;s Connect
              </button>
            </div>

            {/* Social links */}
            <div style={{ display: "flex", gap: "0.875rem" }}>
              {[
                {
                  label: "LinkedIn",
                  href: "https://linkedin.com/in/shaheer-ahmed",
                  color: "#185FA5",
                  icon: (
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                },
                {
                  label: "GitHub",
                  href: "https://github.com/Shaheer005",
                  color: "#9ca3af",
                  icon: (
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  ),
                },
                {
                  label: "Email",
                  href: "mailto:shaheer05ahmed@gmail.com",
                  color: "#534AB7",
                  icon: (
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M2 8l10 7 10-7" />
                    </svg>
                  ),
                },
              ].map((s) => (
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
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: s.color,
                    textDecoration: "none",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${s.color}22`;
                    e.currentTarget.style.borderColor = `${s.color}66`;
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = `0 6px 16px ${s.color}33`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ─── RIGHT: open composition (no card border) ─── */}
          <div
            style={{
              flex: "1 1 300px",
              maxWidth: "420px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1.75rem",
              position: "relative",
            }}
          >
            {/* Floating decorative shield — top left */}
            <div
              style={{
                position: "absolute",
                top: "-20px",
                left: "-20px",
                opacity: 0.12,
                animation: "float 6s ease-in-out infinite",
              }}
            >
              <svg width="48" height="56" viewBox="0 0 24 28" fill="#185FA5">
                <path d="M12 2L3 6v7c0 6 3.75 11.15 9 12.35C17.25 24.15 21 19.25 21 13V6L12 2z" />
              </svg>
            </div>

            {/* Floating decorative code icon — bottom right */}
            <div
              style={{
                position: "absolute",
                bottom: "20px",
                right: "-10px",
                opacity: 0.1,
                animation: "float 8s ease-in-out infinite 1s",
              }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#534AB7" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M9 9l-3 3 3 3M15 9l3 3-3 3M13 7l-2 10" />
              </svg>
            </div>

            {/* Avatar — large circle, no card wrapper */}
            <div
              style={{
                width: "130px",
                height: "130px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #185FA5 0%, #534AB7 60%, #0F6E56 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "42px",
                fontWeight: 700,
                color: "#fff",
                fontFamily: "'Space Grotesk', sans-serif",
                boxShadow: "0 0 50px rgba(24,95,165,0.35), 0 0 80px rgba(83,74,183,0.15)",
                border: "3px solid rgba(255,255,255,0.1)",
                flexShrink: 0,
              }}
            >
              SA
            </div>

            {/* Name + title — floating text, no card */}
            <div style={{ textAlign: "center" }}>
              <p
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#fff",
                  fontFamily: "'Space Grotesk', sans-serif",
                  marginBottom: "4px",
                }}
              >
                Shaheer Ahmed
              </p>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", marginBottom: "4px" }}>
                Full-Stack Security Engineer
              </p>
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.28)" }}>
                DHA Suffa University · Karachi
              </p>
            </div>

            {/* Divider */}
            <div
              style={{
                width: "200px",
                height: "1px",
                background: "linear-gradient(90deg, transparent, rgba(24,95,165,0.4), rgba(83,74,183,0.4), transparent)",
              }}
            />

            {/* Stats row — no card border */}
            <div style={{ display: "flex", gap: "2.5rem" }}>
              {[
                { num: "1,200+", label: "Hours" },
                { num: "30+", label: "Secured" },
                { num: "15+", label: "Certs" },
              ].map((stat) => (
                <div key={stat.label} style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "22px",
                      fontWeight: 700,
                      color: "#7dd3fc",
                      fontFamily: "'Space Grotesk', sans-serif",
                      lineHeight: 1,
                    }}
                  >
                    {stat.num}
                  </div>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", marginTop: "5px" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Tech pills — floating */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center", maxWidth: "280px" }}>
              {["Python", "React", "FastAPI", "Security", "Node.js"].map((t) => (
                <span
                  key={t}
                  style={{
                    background: "rgba(24,95,165,0.15)",
                    border: "1px solid rgba(24,95,165,0.25)",
                    color: "#7dd3fc",
                    fontSize: "12px",
                    fontWeight: 600,
                    padding: "5px 14px",
                    borderRadius: "20px",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
