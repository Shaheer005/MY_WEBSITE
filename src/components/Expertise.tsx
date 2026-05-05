"use client";

const categories = [
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="4" y="8" width="36" height="28" rx="4" stroke="#185FA5" strokeWidth="2" fill="rgba(24,95,165,0.12)" />
        <path d="M14 18l-5 4 5 4M30 18l5 4-5 4M20 28l4-12" stroke="#185FA5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Languages & Frameworks",
    subtitle: "Core development stack",
    borderColor: "#185FA5",
    pillColor: "#185FA5",
    pillBg: "rgba(24,95,165,0.15)",
    skills: ["Python", "JavaScript", "TypeScript", "React.js", "Node.js", "FastAPI", "Bash", "HTML / CSS", "SQL", "Tailwind CSS"],
  },
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <path d="M22 4L6 10v12c0 12 6.5 21.5 16 25 9.5-3.5 16-13 16-25V10L22 4z" fill="rgba(83,74,183,0.12)" stroke="#534AB7" strokeWidth="2" />
        <path d="M15 22l4.5 4.5 9-9" stroke="#534AB7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Security & Offensive Tools",
    subtitle: "Cybersecurity & assessment",
    borderColor: "#534AB7",
    pillColor: "#534AB7",
    pillBg: "rgba(83,74,183,0.15)",
    skills: ["Kali Linux", "OWASP ZAP", "Nuclei", "VirusTotal API", "Burp Suite", "Nmap", "Ethical Hacking", "Vulnerability Assessment", "Penetration Testing", "Bug Bounty"],
  },
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="16" stroke="#0F6E56" strokeWidth="2" fill="rgba(15,110,86,0.12)" />
        <path d="M15 22h14M22 15v14" stroke="#0F6E56" strokeWidth="2" strokeLinecap="round" />
        <circle cx="22" cy="22" r="4" fill="#0F6E56" />
      </svg>
    ),
    title: "DevOps & Deployment",
    subtitle: "Infrastructure & tooling",
    borderColor: "#0F6E56",
    pillColor: "#0F6E56",
    pillBg: "rgba(15,110,86,0.15)",
    skills: ["Git / GitHub", "Linux CLI", "Vercel", "Supabase", "REST API Design", "API Documentation", "Performance Optimisation", "Browser Extensions", "CLI Tools", "AI Automation"],
  },
];

export default function Expertise() {
  return (
    <section id="expertise" style={{ background: "#0a0e17", padding: "6rem 1.5rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "3.5rem" }}>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 36px)",
              fontWeight: 700,
              color: "#185FA5",
              fontFamily: "'Space Grotesk', sans-serif",
              marginBottom: "0.5rem",
            }}
          >
            Expertise &amp; Tools
          </h2>
          <div
            style={{
              width: "100px",
              height: "4px",
              background: "linear-gradient(90deg, #185FA5, #534AB7)",
              borderRadius: "2px",
              marginBottom: "1rem",
            }}
          />
          <p style={{ fontSize: "17px", color: "#5F5E5A" }}>
            The full stack of security &amp; development. This is what 1,200+ hours of focused work looks like.
          </p>
        </div>

        {/* Category cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
          }}
        >
          {categories.map((cat, ci) => (
            <div
              key={ci}
              style={{
                background: "#1a1f2e",
                border: `2px solid ${cat.borderColor}`,
                borderRadius: "14px",
                padding: "2rem",
                transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = "rotateY(3deg) rotateX(-3deg) translateZ(12px)";
                el.style.boxShadow = `0 20px 50px ${cat.borderColor}28, inset 0 0 20px rgba(83,74,183,0.05)`;
                el.style.borderColor = cat.pillColor;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "none";
                el.style.boxShadow = "none";
                el.style.borderColor = cat.borderColor;
              }}
            >
              {/* Card header */}
              <div style={{ marginBottom: "0.5rem" }}>{cat.icon}</div>
              <h3
                style={{
                  fontSize: "19px",
                  fontWeight: 700,
                  color: "#e2e8f0",
                  marginBottom: "0.25rem",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {cat.title}
              </h3>
              <p style={{ fontSize: "13px", color: "#8a8fa8", marginBottom: "1.5rem" }}>
                {cat.subtitle} · {cat.skills.length} technologies
              </p>

              {/* Pill grid */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      background: cat.pillBg,
                      color: cat.pillColor,
                      border: `1px solid ${cat.pillColor}44`,
                      fontSize: "12px",
                      fontWeight: 600,
                      padding: "0.4rem 0.85rem",
                      borderRadius: "20px",
                      fontFamily: "'Space Grotesk', sans-serif",
                      transition: "all 0.2s ease",
                      cursor: "default",
                      whiteSpace: "nowrap",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.background = cat.pillColor;
                      el.style.color = "#fff";
                      el.style.transform = "scale(1.08)";
                      el.style.boxShadow = `0 4px 12px ${cat.pillColor}44`;
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.background = cat.pillBg;
                      el.style.color = cat.pillColor;
                      el.style.transform = "none";
                      el.style.boxShadow = "none";
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
