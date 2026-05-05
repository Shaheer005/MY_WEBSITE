"use client";
import { useState } from "react";

const experiences = [
  {
    id: "cookd",
    role: "Development Intern",
    company: "Cook'd Brands",
    duration: "Jul 2025 – Nov 2025",
    period: "5 months",
    brief:
      "Redesigned website and internal HR system. 85% UX improvement, 40% faster load times.",
    description:
      "Redesigned and developed the company's main website and internal HR Management System, improving user experience and system performance by 85%.",
    bullets: [
      "Implemented modern UI frameworks and optimized backend workflows, reducing load times by 40%",
      "Integrated real-time operational data into Cook'd's proprietary Internal Operations Platform (IOP), enabling seamless synchronization between HR, performance, and analytics modules",
      "Collaborated with cross-functional teams in the Product Engineering & Design department to deliver solutions for internal operations and brand visibility",
      "Recognized for exceptional technical precision, adaptability, and consistent delivery under tight deadlines",
    ],
    achievements: [
      "85% UX improvement",
      "40% reduction in load times",
      "Real-time data integration",
      "Cross-team collaboration",
    ],
    tech: ["React", "Node.js", "Tailwind CSS", "Supabase", "Performance Optimization"],
    borderColor: "#0F6E56",
    iconBg: "rgba(15,110,86,0.18)",
    iconColor: "#0F6E56",
    initials: "C",
  },
];

export default function WorkExperience() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleEnter = (id: string) => setExpanded(id);
  const handleLeave = () => setExpanded(null);
  // Keep click for touch devices
  const handleClick = (id: string) => setExpanded(expanded === id ? null : id);

  return (
    <section
      id="experience"
      style={{ background: "#0a0e17", padding: "6rem 1.5rem", borderTop: "1px solid #1a2030" }}
    >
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
            Work Experience
          </h2>
          <div
            style={{
              width: "100px",
              height: "4px",
              background: "linear-gradient(90deg, #185FA5, #0F6E56)",
              borderRadius: "2px",
              marginBottom: "1rem",
            }}
          />
          <p style={{ fontSize: "17px", color: "#9ca3af" }}>
            Real-world impact in production environments
          </p>
        </div>

        {/* Experience cards — single column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {experiences.map((exp) => {
            const isExp = expanded === exp.id;
            return (
              <div
                key={exp.id}
                onMouseEnter={() => handleEnter(exp.id)}
                onMouseLeave={handleLeave}
                onClick={() => handleClick(exp.id)}
                style={{
                  background: isExp ? "#1f2635" : "#1a1f2e",
                  border: `2px solid ${isExp ? "#185FA5" : exp.borderColor}`,
                  borderRadius: "12px",
                  padding: "2rem",
                  cursor: "pointer",
                  transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
                  transform: isExp ? "scale(1.01)" : "none",
                  boxShadow: isExp
                    ? "0 20px 50px rgba(24,95,165,0.18)"
                    : "0 2px 10px rgba(0,0,0,0.2)",
                  position: "relative",
                }}
              >
                {/* Collapsed header */}
                <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                  {/* Company icon */}
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      flexShrink: 0,
                      background: exp.iconBg,
                      border: `1px solid ${exp.iconColor}44`,
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "22px",
                      fontWeight: 700,
                      color: exp.iconColor,
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {exp.initials}
                  </div>

                  <div style={{ flex: 1 }}>
                    {/* Role + date row */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        flexWrap: "wrap",
                        gap: "0.5rem",
                        marginBottom: "0.35rem",
                      }}
                    >
                      <h3
                        style={{
                          fontSize: "20px",
                          fontWeight: 600,
                          color: "#185FA5",
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}
                      >
                        {exp.role}
                      </h3>
                      <span
                        style={{
                          fontSize: "12px",
                          color: "#9ca3af",
                          background: "rgba(255,255,255,0.04)",
                          padding: "3px 10px",
                          borderRadius: "20px",
                          border: "1px solid #2A2F3A",
                        }}
                      >
                        {exp.duration}
                      </span>
                    </div>

                    <p style={{ fontSize: "14px", color: "#534AB7", fontWeight: 500, marginBottom: "0.5rem" }}>
                      {exp.company}
                      <span style={{ color: "#3a3f4a", fontWeight: 400, marginLeft: "0.5rem" }}>
                        · {exp.period}
                      </span>
                    </p>

                    {/* Brief (collapsed only) */}
                    {!isExp && (
                      <p
                        style={{
                          fontSize: "14px",
                          color: "#9ca3af",
                          lineHeight: 1.6,
                          overflow: "hidden",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                        }}
                      >
                        {exp.brief}
                      </p>
                    )}
                  </div>
                </div>

                {/* Expanded content */}
                {isExp && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid #2A2F3A" }}
                  >
                    <p style={{ fontSize: "14px", color: "#9ca3af", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                      {exp.description}
                    </p>

                    <ul style={{ padding: 0, margin: "0 0 1.5rem 0", listStyle: "none" }}>
                      {exp.bullets.map((b, bi) => (
                        <li
                          key={bi}
                          style={{
                            display: "flex",
                            gap: "0.75rem",
                            alignItems: "flex-start",
                            marginBottom: "0.65rem",
                          }}
                        >
                          <span
                            style={{
                              color: "#0F6E56",
                              fontSize: "16px",
                              flexShrink: 0,
                              marginTop: "1px",
                            }}
                          >
                            ›
                          </span>
                          <span style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.6 }}>
                            {b}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Achievements */}
                    <div style={{ marginBottom: "1.5rem" }}>
                      <p
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#0F6E56",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          marginBottom: "0.75rem",
                        }}
                      >
                        Key Achievements
                      </p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                        {exp.achievements.map((a) => (
                          <span
                            key={a}
                            style={{
                              background: "rgba(15,110,86,0.15)",
                              color: "#0F6E56",
                              fontSize: "12px",
                              fontWeight: 600,
                              padding: "0.3rem 0.85rem",
                              borderRadius: "20px",
                              border: "1px solid rgba(15,110,86,0.3)",
                            }}
                          >
                            ✓ {a}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tech badges */}
                    <div>
                      <p
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#534AB7",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          marginBottom: "0.75rem",
                        }}
                      >
                        Technologies
                      </p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            style={{
                              background: "rgba(83,74,183,0.18)",
                              color: "#534AB7",
                              fontSize: "12px",
                              fontWeight: 600,
                              padding: "0.3rem 0.85rem",
                              borderRadius: "20px",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Chevron */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "1.25rem",
                    right: "1.5rem",
                    color: "#534AB7",
                    fontSize: "18px",
                    transition: "transform 0.5s ease",
                    transform: isExp ? "rotate(180deg)" : "none",
                    pointerEvents: "none",
                  }}
                >
                  ⌄
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
