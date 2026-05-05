"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (visualRef.current && window.innerWidth > 768) {
        visualRef.current.style.transform = `translateY(${window.scrollY * 0.25}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #185FA5 0%, #0a1220 70%, #0F1419 100%)",
        display: "flex",
        alignItems: "center",
        paddingTop: "70px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background patterns */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 25% 25%, rgba(83,74,183,0.18) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(24,95,165,0.12) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div
        className="max-w-7xl mx-auto px-6 w-full hero-inner"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "4rem",
          flexWrap: "wrap",
        }}
      >
        {/* Left text — 50% */}
        <div style={{ flex: "1 1 320px", maxWidth: "600px", minWidth: 0 }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(83,74,183,0.2)",
              border: "1px solid rgba(83,74,183,0.4)",
              borderRadius: "20px",
              padding: "0.35rem 1rem",
              fontSize: "13px",
              fontWeight: 500,
              color: "#a78bfa",
              marginTop: "2rem",
              marginBottom: "1.5rem",
              letterSpacing: "0.05em",
            }}
          >
            Full-Stack Security Engineer
          </div>

          <h1
            style={{
              fontSize: "clamp(22px, 3vw, 36px)",
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.4,
              letterSpacing: "-0.5px",
              marginBottom: "1.5rem",
              fontFamily: "'Space Grotesk', sans-serif",
              textShadow: "0 4px 20px rgba(0,0,0,0.4)",
              wordBreak: "break-word",
              overflowWrap: "break-word",
              maxWidth: "650px",
            }}
          >
            Your startup is one breach away from losing everything.{" "}
            <span
              style={{
                color: "#7dd3fc",
                textShadow: "0 0 30px rgba(125,211,252,0.4)",
              }}
            >
              I build the security systems that prevent it.
            </span>
          </h1>

          {/* Hero stats — directly under headline */}
          <div style={{ display: "flex", gap: "1.5rem", marginBottom: "3rem", flexWrap: "wrap", alignItems: "center" }}>
            {[
              { num: "1,200+", label: "Hours Built" },
              { num: "30+", label: "Systems Secured" },
              { num: "15+", label: "Certifications" },
            ].map((s, idx, arr) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ fontSize: "16px", fontWeight: 700, color: "#185FA5" }}>
                  {s.num}
                </span>
                <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.45)" }}>
                  {s.label}
                </span>
                {idx < arr.length - 1 && (
                  <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "14px", marginLeft: "0.25rem" }}>|</span>
                )}
              </div>
            ))}
          </div>

          <p
            style={{
              fontSize: "clamp(15px, 2vw, 18px)",
              fontWeight: 400,
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.9,
              marginBottom: "3rem",
              maxWidth: "680px",
              letterSpacing: "0.3px",
            }}
          >
            Finding vulnerabilities before attackers do. Whether you need a custom security tool,
            an audit, or full-stack development — threats become your competitive advantage.
          </p>

          <div
            className="hero-cta-row"
            style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", marginTop: "3rem", alignItems: "center" }}
          >
            <button
              onClick={() => scrollTo("contact")}
              style={{
                background: "#185FA5",
                color: "#fff",
                fontSize: "16px",
                fontWeight: 600,
                padding: "0.875rem 2rem",
                borderRadius: "8px",
                border: "2px solid #185FA5",
                cursor: "pointer",
                transition: "all 0.3s",
                minWidth: "200px",
                whiteSpace: "nowrap",
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "#1050a0";
                el.style.borderColor = "#1050a0";
                el.style.boxShadow = "0 0 20px rgba(24,95,165,0.5)";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "#185FA5";
                el.style.borderColor = "#185FA5";
                el.style.boxShadow = "none";
                el.style.transform = "none";
              }}
            >
              Discuss Your Project
            </button>
            <button
              onClick={() => scrollTo("projects")}
              style={{
                background: "transparent",
                color: "#534AB7",
                fontSize: "16px",
                fontWeight: 600,
                padding: "0.75rem 1.75rem",
                borderRadius: "8px",
                border: "2px solid #534AB7",
                cursor: "pointer",
                transition: "all 0.3s",
                minWidth: "160px",
                whiteSpace: "nowrap",
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "#534AB7";
                el.style.color = "#fff";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "transparent";
                el.style.color = "#534AB7";
                el.style.transform = "none";
              }}
            >
              See My Work
            </button>
          </div>
        </div>

        {/* Right 3D shield — 50%, centered, LARGE */}
        <div
          ref={visualRef}
          style={{
            flex: "0 1 520px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
          className="parallax-element hero-shield-col"
        >
          {/* Ambient glow — lives on the outer wrapper so no box boundary */}
          <div
            style={{
              position: "absolute",
              width: "600px",
              height: "600px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(24,95,165,0.18) 0%, rgba(83,74,183,0.08) 40%, transparent 70%)",
              pointerEvents: "none",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />

          {/* Shield — no fixed-size wrapper so no visible box */}
          <div
            style={{
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Main shield container — floating */}
            <div
              className="float-animate"
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Shield SVG */}
              <svg
                viewBox="0 0 280 320"
                style={{
                  width: "clamp(220px, 32vw, 420px)",
                  height: "auto",
                  display: "block",
                }}
                className="shield-pulse"
              >
                <defs>
                  <linearGradient id="shieldGradHero" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#185FA5" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#534AB7" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#0F6E56" stopOpacity="0.75" />
                  </linearGradient>
                  <linearGradient id="shieldBorderHero" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7dd3fc" />
                    <stop offset="100%" stopColor="#534AB7" />
                  </linearGradient>
                  <filter id="glowHero">
                    <feGaussianBlur stdDeviation="5" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Outer shield */}
                <path
                  d="M140 18 L250 62 L250 152 C250 222 197 278 140 300 C83 278 30 222 30 152 L30 62 Z"
                  fill="url(#shieldGradHero)"
                  stroke="url(#shieldBorderHero)"
                  strokeWidth="2.5"
                  filter="url(#glowHero)"
                />
                {/* Inner shield border */}
                <path
                  d="M140 42 L226 78 L226 152 C226 208 188 254 140 272 C92 254 54 208 54 152 L54 78 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1.5"
                />
                {/* Second inner ring */}
                <path
                  d="M140 68 L202 96 L202 152 C202 194 178 228 140 244 C102 228 78 194 78 152 L78 96 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                {/* Checkmark */}
                <path
                  d="M104 155 L127 178 L176 132"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#glowHero)"
                />
                {/* Corner dots */}
                <circle cx="96" cy="118" r="4" fill="rgba(255,255,255,0.45)" />
                <circle cx="184" cy="118" r="4" fill="rgba(255,255,255,0.45)" />
                <circle cx="140" cy="92" r="5" fill="rgba(255,255,255,0.55)" />
                {/* Bottom accent */}
                <circle cx="140" cy="220" r="3" fill="rgba(125,211,252,0.6)" />
                <circle cx="120" cy="210" r="2" fill="rgba(125,211,252,0.4)" />
                <circle cx="160" cy="210" r="2" fill="rgba(125,211,252,0.4)" />
              </svg>

              {/* Orbiting particles */}
              {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    width: i % 2 === 0 ? "8px" : "5px",
                    height: i % 2 === 0 ? "8px" : "5px",
                    borderRadius: "50%",
                    background: i % 2 === 0 ? "#7dd3fc" : "#534AB7",
                    top: "50%",
                    left: "50%",
                    transform: `rotate(${deg}deg) translateX(200px) translateY(-50%)`,
                    boxShadow: `0 0 10px ${i % 2 === 0 ? "#7dd3fc" : "#534AB7"}`,
                    animation: `spin-slow ${12 + i}s linear infinite`,
                  }}
                />
              ))}
            </div>

            {/* Floating tech labels */}
            {[
              { label: "Python", x: "-5%", y: "18%", color: "#185FA5" },
              { label: "FastAPI", x: "80%", y: "12%", color: "#534AB7" },
              { label: "React", x: "82%", y: "68%", color: "#0F6E56" },
              { label: "Security", x: "-8%", y: "70%", color: "#7dd3fc" },
            ].map((t) => (
              <div
                key={t.label}
                style={{
                  position: "absolute",
                  left: t.x,
                  top: t.y,
                  background: "rgba(15,20,25,0.88)",
                  border: `1px solid ${t.color}`,
                  borderRadius: "6px",
                  padding: "5px 12px",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: t.color,
                  whiteSpace: "nowrap",
                  backdropFilter: "blur(6px)",
                  boxShadow: `0 0 12px ${t.color}33`,
                }}
              >
                {t.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          opacity: 0.5,
        }}
      >
        <span style={{ fontSize: "11px", color: "#fff", letterSpacing: "0.1em" }}>SCROLL</span>
        <div
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, #fff, transparent)",
            animation: "float 2s ease-in-out infinite",
          }}
        />
      </div>
    </section>
  );
}
