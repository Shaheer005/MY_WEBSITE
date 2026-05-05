"use client";
import { useEffect, useRef, useState } from "react";

const metrics = [
  {
    number: 1200,
    suffix: "+",
    unit: "Hours of Expertise",
    description: "Security engineering, development, and tool building — not theory, production work.",
    borderColor: "#185FA5",
    numColor: "#185FA5",
    glowColor: "rgba(24,95,165,0.15)",
  },
  {
    number: 30,
    suffix: "+",
    unit: "Systems Secured",
    description: "Audits, penetration tests, and security assessments across real infrastructure.",
    borderColor: "#534AB7",
    numColor: "#534AB7",
    glowColor: "rgba(83,74,183,0.15)",
  },
  {
    number: 15,
    suffix: "+",
    unit: "Certifications",
    description: "Across security, development, and emerging threats — because threats keep evolving.",
    borderColor: "#0F6E56",
    numColor: "#0F6E56",
    glowColor: "rgba(15,110,86,0.15)",
  },
  {
    number: 0,
    suffix: "",
    unit: "Breaches on My Watch",
    description: "Every system I've secured has stayed secure. That's the only metric that matters.",
    borderColor: "#5F5E5A",
    numColor: "#185FA5",
    glowColor: "rgba(95,94,90,0.1)",
  },
];

function Counter({
  target,
  suffix,
  color,
  animate,
}: {
  target: number;
  suffix: string;
  color: string;
  animate: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) return;
    let start = 0;
    const duration = 1800;
    const step = Math.max(1, Math.ceil(target / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [animate, target]);

  return (
    <span
      style={{
        fontSize: "clamp(42px, 5vw, 56px)",
        fontWeight: 700,
        color,
        lineHeight: 1,
        fontFamily: "'Space Grotesk', sans-serif",
        transition: "color 0.3s",
      }}
    >
      {animate ? count.toLocaleString() : 0}
      {suffix}
    </span>
  );
}

export default function Results() {
  const ref = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="results"
      style={{
        background: "linear-gradient(135deg, rgba(24,95,165,0.06) 0%, #0F1419 60%, rgba(83,74,183,0.04) 100%)",
        borderTop: "3px solid #534AB7",
        padding: "6rem 1.5rem",
      }}
      ref={ref}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "3.5rem", textAlign: "center" }}>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 36px)",
              fontWeight: 700,
              color: "#185FA5",
              fontFamily: "'Space Grotesk', sans-serif",
              marginBottom: "0.5rem",
            }}
          >
            Impact &amp; Results
          </h2>
          <div
            style={{
              width: "100px",
              height: "4px",
              background: "linear-gradient(90deg, #534AB7, #185FA5)",
              borderRadius: "2px",
              margin: "0 auto 1rem",
            }}
          />
          <p style={{ fontSize: "17px", color: "#5F5E5A" }}>
            Measurable outcomes from real projects
          </p>
        </div>

        {/* Metrics grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.75rem",
          }}
        >
          {metrics.map((m, i) => (
            <div
              key={i}
              style={{
                background: `linear-gradient(135deg, #1a1f2e 0%, #1a1f2e 80%, ${m.glowColor} 100%)`,
                border: `2px solid ${m.borderColor}`,
                borderRadius: "12px",
                padding: "2.25rem 2rem",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.35s ease",
                minHeight: "240px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = "scale(1.06) translateY(-4px)";
                el.style.boxShadow = `0 15px 40px ${m.glowColor}, 0 0 0 1px ${m.borderColor}44`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "none";
                el.style.boxShadow = "none";
              }}
            >
              {/* Subtle background glow */}
              <div
                style={{
                  position: "absolute",
                  top: "-20px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "120px",
                  height: "80px",
                  background: `radial-gradient(ellipse, ${m.glowColor} 0%, transparent 70%)`,
                  pointerEvents: "none",
                }}
              />

              <Counter
                target={m.number}
                suffix={m.suffix}
                color={m.numColor}
                animate={animated}
              />

              <span
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#534AB7",
                  marginTop: "0.6rem",
                  marginBottom: "0.9rem",
                  letterSpacing: "0.02em",
                }}
              >
                {m.unit}
              </span>

              <p
                style={{
                  fontSize: "13px",
                  color: "#5F5E5A",
                  lineHeight: 1.65,
                  maxWidth: "90%",
                }}
              >
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
