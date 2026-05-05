"use client";
import { useState } from "react";

const certs = [
  {
    abbr: "GC",
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    date: "Aug 2024",
    description:
      "Comprehensive cybersecurity foundations, Python scripting, Linux command line, networking, cryptography, incident response.",
    skills: ["Cybersecurity", "Python", "Linux", "Networking", "Cryptography"],
    color: "#185FA5",
    verifyLink: null,
    certImage: null,
  },
  {
    abbr: "IS",
    name: "ISO/IEC 27001:2022 Information Security Associate",
    issuer: "SkillFront",
    date: "Sept 2024",
    description:
      "Information security management systems, ISMS implementation, risk management, security controls.",
    skills: ["Information Security", "Risk Management", "ISMS", "Compliance"],
    color: "#534AB7",
    verifyLink: null,
    certImage: null,
  },
  {
    abbr: "EH",
    name: "Ethical Hacking and Red Teaming",
    issuer: "Spotlinks & DHA Suffa University",
    date: "Oct 2024",
    description:
      "Ethical hacking methodologies, penetration testing, red team operations, vulnerability exploitation.",
    skills: ["Ethical Hacking", "Penetration Testing", "Red Team", "Vuln Analysis"],
    color: "#0F6E56",
    verifyLink: null,
    certImage: null,
  },
  {
    abbr: "SC",
    name: "Security Operations Center (SOC)",
    issuer: "Cisco",
    date: "Jun 2025",
    description:
      "SOC operations, security monitoring, incident detection, threat analysis, SIEM tools.",
    skills: ["SOC Operations", "Monitoring", "Threat Detection", "SIEM"],
    color: "#185FA5",
    verifyLink: null,
    certImage: null,
  },
  {
    abbr: "ST",
    name: "Foundations of Software Testing & Validation",
    issuer: "University of Leeds",
    date: "May 2025",
    description:
      "Software testing methodologies, test automation, validation strategies, quality assurance.",
    skills: ["Software Testing", "Test Automation", "QA", "Validation"],
    color: "#534AB7",
    verifyLink: null,
    certImage: null,
  },
  {
    abbr: "ML",
    name: "Machine Learning with Python",
    issuer: "IBM",
    date: "Oct 2024",
    description:
      "ML algorithms, Python libraries (scikit-learn, pandas), model training and evaluation.",
    skills: ["Machine Learning", "Python", "Data Science", "AI"],
    color: "#0F6E56",
    verifyLink: null,
    certImage: null,
  },
  {
    abbr: "DB",
    name: "Databases and SQL for Data Science",
    issuer: "IBM",
    date: "Jun 2024",
    description:
      "SQL fundamentals, database design, Python data manipulation, query optimization.",
    skills: ["SQL", "Databases", "Python", "Data Analysis"],
    color: "#185FA5",
    verifyLink: null,
    certImage: null,
  },
  {
    abbr: "AI",
    name: "Introduction to Generative AI",
    issuer: "Google Cloud",
    date: "Mar 2024",
    description:
      "Generative AI concepts, LLM fundamentals, prompt engineering, AI applications.",
    skills: ["Generative AI", "LLMs", "Prompt Engineering", "AI Concepts"],
    color: "#534AB7",
    verifyLink: null,
    certImage: null,
  },
];

export default function Certifications() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="certifications" style={{ background: "#0F1419", padding: "6rem 1.5rem" }}>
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
            Certifications &amp; Credentials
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
            8 certifications proving expertise across security, development, and emerging threats — because security never stops evolving.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1.5rem",
            alignItems: "start",
          }}
        >
          {certs.map((c, i) => {
            const isHov = hovered === i;
            return (
              <div
                key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: isHov
                    ? "rgba(30,36,52,0.95)"
                    : "rgba(26,31,46,0.85)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  borderRadius: "14px",
                  padding: isHov ? "1.75rem" : "1.5rem",
                  cursor: "pointer",
                  transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
                  transform: isHov ? "translateY(-6px)" : "none",
                  boxShadow: isHov
                    ? `0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px ${c.color}66`
                    : "0 2px 12px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.05)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Top accent bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background: `linear-gradient(90deg, ${c.color}, transparent)`,
                    borderRadius: "14px 14px 0 0",
                    opacity: isHov ? 1 : 0.4,
                    transition: "opacity 0.5s",
                  }}
                />

                {/* Collapsed header row */}
                <div style={{ display: "flex", alignItems: "flex-start", gap: "0.875rem" }}>
                  {/* Initials badge */}
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      flexShrink: 0,
                      borderRadius: "10px",
                      background: `linear-gradient(135deg, ${c.color}33, ${c.color}18)`,
                      border: `1px solid ${c.color}44`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: c.color,
                      fontFamily: "'Space Grotesk', sans-serif",
                      transition: "all 0.3s",
                      boxShadow: isHov ? `0 0 12px ${c.color}33` : "none",
                    }}
                  >
                    {c.abbr}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: isHov ? "#fff" : "#c8cdd8",
                        lineHeight: 1.4,
                        fontFamily: "'Space Grotesk', sans-serif",
                        marginBottom: "4px",
                        transition: "color 0.3s",
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: isHov ? 10 : 2,
                        WebkitBoxOrient: "vertical",
                      }}
                    >
                      {c.name}
                    </h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "12px", color: c.color, fontWeight: 500 }}>
                        {c.issuer}
                      </span>
                      <span
                        style={{
                          fontSize: "11px",
                          color: "#3a4050",
                          background: "rgba(255,255,255,0.05)",
                          padding: "2px 8px",
                          borderRadius: "20px",
                          border: "1px solid #2A2F3A",
                        }}
                      >
                        {c.date}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expanded content */}
                {isHov && (
                  <div style={{ marginTop: "1.25rem" }}>
                    {/* Certificate image placeholder */}
                    <div
                      style={{
                        width: "100%",
                        height: "120px",
                        borderRadius: "8px",
                        background: `linear-gradient(135deg, ${c.color}22, rgba(10,14,23,0.8))`,
                        border: `1px dashed ${c.color}55`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "1rem",
                        gap: "0.4rem",
                      }}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={c.color} strokeWidth="1.5" opacity={0.7}>
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                      <span style={{ fontSize: "11px", color: `${c.color}88`, fontWeight: 500 }}>
                        Certificate image coming soon
                      </span>
                    </div>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#9ca3af",
                        lineHeight: 1.7,
                        marginBottom: "1rem",
                      }}
                    >
                      {c.description}
                    </p>

                    {/* Skills */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1rem" }}>
                      {c.skills.map((sk) => (
                        <span
                          key={sk}
                          style={{
                            background: `${c.color}22`,
                            color: c.color,
                            fontSize: "11px",
                            fontWeight: 600,
                            padding: "0.25rem 0.65rem",
                            borderRadius: "20px",
                            border: `1px solid ${c.color}33`,
                          }}
                        >
                          {sk}
                        </span>
                      ))}
                    </div>

                    {/* Verify button */}
                    <button
                      disabled={!c.verifyLink}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (c.verifyLink) window.open(c.verifyLink, "_blank");
                      }}
                      title={c.verifyLink ? "View certificate" : "Link coming soon"}
                      style={{
                        width: "100%",
                        padding: "0.55rem",
                        borderRadius: "8px",
                        background: c.verifyLink ? c.color : "transparent",
                        border: `1px solid ${c.color}55`,
                        color: c.verifyLink ? "#fff" : `${c.color}66`,
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: c.verifyLink ? "pointer" : "not-allowed",
                        fontFamily: "'Space Grotesk', sans-serif",
                        transition: "all 0.2s",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.4rem",
                      }}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                      </svg>
                      {c.verifyLink ? "Verify Certificate" : "Link Coming Soon"}
                    </button>
                  </div>
                )}

                {/* Collapse hint */}
                {!isHov && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      marginTop: "0.75rem",
                    }}
                  >
                    <span style={{ fontSize: "11px", color: "#3a4050", fontWeight: 500 }}>
                      Hover to expand →
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
