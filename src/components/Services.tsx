"use client";
import { useState } from "react";

const services = [
  {
    serviceValue: "security-tool",
    buttonLabel: "Request Custom Build →",
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <path
          d="M28 6L8 14v14c0 14 8.8 27 20 30 11.2-3 20-16 20-30V14L28 6z"
          fill="rgba(24,95,165,0.18)"
          stroke="#185FA5"
          strokeWidth="2"
        />
        <path
          d="M20 25h16M24 21v8"
          stroke="#185FA5"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="28" cy="28" r="5" stroke="#185FA5" strokeWidth="1.5" fill="none" />
      </svg>
    ),
    title: "Security Tool Development",
    accentColor: "#185FA5",
  },
  {
    serviceValue: "consulting",
    buttonLabel: "Book a Free Audit →",
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="14" stroke="#534AB7" strokeWidth="2" fill="rgba(83,74,183,0.15)" />
        <circle cx="28" cy="28" r="7" stroke="#534AB7" strokeWidth="1.5" />
        <path
          d="M28 14V10M28 46v-4M14 28H10M46 28h-4"
          stroke="#534AB7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M37 19l-2.5 2.5M21.5 34.5l-2.5 2.5M37 37l-2.5-2.5M21.5 21.5l-2.5-2.5"
          stroke="#534AB7"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Security Consulting",
    accentColor: "#534AB7",
  },
  {
    serviceValue: "fullstack",
    buttonLabel: "Hire Me →",
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <rect x="8" y="12" width="40" height="32" rx="4" stroke="#0F6E56" strokeWidth="2" fill="rgba(15,110,86,0.15)" />
        <path
          d="M20 24l-5 4 5 4M36 24l5 4-5 4M26 34l4-12"
          stroke="#0F6E56"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Full-Stack Development",
    accentColor: "#0F6E56",
  },
  {
    serviceValue: "automation",
    buttonLabel: "Automate Your Workflow →",
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <circle cx="14" cy="14" r="7" stroke="#185FA5" strokeWidth="2" fill="rgba(24,95,165,0.15)" />
        <circle cx="42" cy="14" r="7" stroke="#185FA5" strokeWidth="2" fill="rgba(24,95,165,0.15)" />
        <circle cx="28" cy="42" r="7" stroke="#185FA5" strokeWidth="2" fill="rgba(24,95,165,0.15)" />
        <path
          d="M21 14h14M20 20l-5 16M36 20l5 16"
          stroke="#185FA5"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Automation & Integration",
    accentColor: "#185FA5",
  },
  {
    serviceValue: "custom",
    buttonLabel: "Let's Discuss →",
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <path
          d="M28 10l-7 7H13v8l-7 7 7 7v8h8l7 7 7-7h8v-8l7-7-7-7v-8h-8z"
          stroke="#534AB7"
          strokeWidth="2"
          fill="rgba(83,74,183,0.15)"
        />
        <circle cx="28" cy="28" r="5" fill="#534AB7" />
        <circle cx="28" cy="28" r="2" fill="rgba(255,255,255,0.6)" />
      </svg>
    ),
    title: "Custom Solutions",
    accentColor: "#534AB7",
  },
];

export default function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  const handleStartProject = (serviceValue: string) => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent("prefill-service", { detail: serviceValue })
      );
    }, 600);
  };

  return (
    <section
      id="services"
      style={{ background: "#0F1419", padding: "6rem 1.5rem" }}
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
            What I Build For You
          </h2>
          <div
            style={{
              width: "100px",
              height: "4px",
              background: "linear-gradient(90deg, #185FA5, #534AB7)",
              borderRadius: "2px",
            }}
          />
        </div>

        {/* Grid — 5 columns */}
        <div
          className="services-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {services.map((s, i) => {
            const isHov = hovered === i;
            return (
              <div
                key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: isHov ? "#242b3d" : "#1a1f2e",
                  border: `2px solid ${isHov ? s.accentColor : "#534AB7"}`,
                  borderRadius: "12px",
                  padding: "1.75rem 1.25rem",
                  minHeight: "340px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  transition: "all 0.4s ease",
                  transform: isHov ? "scale(1.05) translateY(-4px)" : "none",
                  boxShadow: isHov
                    ? `0 15px 40px rgba(83,74,183,0.3), 0 0 20px ${s.accentColor}22`
                    : "none",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Top glow on hover */}
                {isHov && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "100px",
                      height: "60px",
                      background: `radial-gradient(ellipse, ${s.accentColor}30, transparent)`,
                      pointerEvents: "none",
                    }}
                  />
                )}

                {/* Icon */}
                <div
                  style={{
                    marginBottom: "1.25rem",
                    transition: "transform 0.3s",
                    transform: isHov ? "scale(1.1)" : "none",
                    filter: isHov ? `drop-shadow(0 0 8px ${s.accentColor}66)` : "none",
                  }}
                >
                  {s.icon}
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    color: s.accentColor,
                    textAlign: "center",
                    lineHeight: 1.4,
                    fontFamily: "'Space Grotesk', sans-serif",
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  {s.title}
                </h3>

                {/* Start Project button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartProject(s.serviceValue);
                  }}
                  style={{
                    marginTop: "auto",
                    width: "100%",
                    background: isHov ? s.accentColor : "transparent",
                    border: `2px solid ${s.accentColor}`,
                    borderRadius: "8px",
                    color: isHov ? "#fff" : s.accentColor,
                    fontSize: "13px",
                    fontWeight: 600,
                    padding: "0.65rem 0.75rem",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    fontFamily: "'Space Grotesk', sans-serif",
                    boxShadow: isHov ? `0 4px 15px ${s.accentColor}44` : "none",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = s.accentColor;
                    e.currentTarget.style.color = "#fff";
                    e.currentTarget.style.boxShadow = `0 4px 15px ${s.accentColor}44`;
                  }}
                  onMouseLeave={(e) => {
                    if (hovered !== i) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = s.accentColor;
                      e.currentTarget.style.boxShadow = "none";
                    }
                  }}
                >
                  {s.buttonLabel}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
