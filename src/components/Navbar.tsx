"use client";
import { useState, useEffect } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const sections = links.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          height: "70px",
          background: "rgba(15,20,25,0.95)",
          borderBottom: "1px solid #2A2F3A",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          boxShadow: scrolled ? "0 2px 8px rgba(0,0,0,0.3)" : "none",
        }}
      >
        {/* Glow strip at bottom of nav */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: "linear-gradient(90deg, transparent, #185FA5, #534AB7, #185FA5, transparent)",
            animation: "navGlow 3s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6">
          {/* Logo */}
          <button
            onClick={() => handleNav("#home")}
            className="flex items-center gap-2 cursor-pointer"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z"
                fill="#534AB7"
                fillOpacity="0.3"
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
            <span style={{ fontSize: "20px", fontWeight: 700, color: "#185FA5" }}>
              Shaheer Ahmed
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => {
              const id = l.href.replace("#", "");
              const isActive = active === id;
              return (
                <button
                  key={l.href}
                  onClick={() => handleNav(l.href)}
                  style={{
                    fontSize: isActive ? "18px" : "14px",
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? "#185FA5" : "#5F5E5A",
                    paddingBottom: "2px",
                    transition: "color 0.25s, border-color 0.25s, font-size 0.25s, font-weight 0.25s",
                    cursor: "pointer",
                    background: "none",
                    borderTopWidth: 0,
                    borderLeftWidth: 0,
                    borderRightWidth: 0,
                    borderBottomWidth: "2px",
                    borderBottomStyle: "solid",
                    borderBottomColor: isActive ? "#185FA5" : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) (e.target as HTMLElement).style.color = "#185FA5";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) (e.target as HTMLElement).style.color = "#5F5E5A";
                  }}
                >
                  {l.label}
                </button>
              );
            })}
          </div>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNav("#contact")}
              className="hidden md:block"
              style={{
                background: "#185FA5",
                color: "#fff",
                fontSize: "14px",
                fontWeight: 500,
                padding: "0.6rem 1.25rem",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                transition: "background 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "#1050a0";
                el.style.boxShadow = "0 4px 15px rgba(24,95,165,0.4)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "#185FA5";
                el.style.boxShadow = "none";
              }}
            >
              Get in Touch
            </button>

            {/* Hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 cursor-pointer p-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              style={{ background: "none", border: "none" }}
            >
              <span
                style={{
                  display: "block",
                  width: "22px",
                  height: "2px",
                  background: "#185FA5",
                  transition: "transform 0.3s, opacity 0.3s",
                  transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: "22px",
                  height: "2px",
                  background: "#185FA5",
                  transition: "opacity 0.3s",
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                style={{
                  display: "block",
                  width: "22px",
                  height: "2px",
                  background: "#185FA5",
                  transition: "transform 0.3s, opacity 0.3s",
                  transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Spotlight cone below navbar */}
      <div
        className="nav-spotlight"
        style={{
          position: "fixed",
          top: "70px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "700px",
          height: "280px",
          background:
            "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(24,95,165,0.28) 0%, rgba(83,74,183,0.12) 45%, transparent 75%)",
          pointerEvents: "none",
          zIndex: 49,
        }}
      />

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
          style={{ background: "rgba(15,20,25,0.98)", backdropFilter: "blur(10px)" }}
        >
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              style={{
                fontSize: "24px",
                fontWeight: 600,
                color: "#5F5E5A",
                background: "none",
                border: "none",
                cursor: "pointer",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#185FA5")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#5F5E5A")}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#contact")}
            style={{
              background: "#185FA5",
              color: "#fff",
              fontSize: "16px",
              fontWeight: 500,
              padding: "0.875rem 2rem",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              marginTop: "1rem",
            }}
          >
            Get in Touch
          </button>
        </div>
      )}
    </>
  );
}
