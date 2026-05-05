"use client";
import { useState } from "react";

const projects = [
  {
    id: "moku",
    title: "Moku-analyzer",
    subtitle: "Vulnerability Scanner Service",
    brief: "FastAPI vulnerability scanner with plugin architecture and async job engine.",
    gradient: "linear-gradient(135deg, #0F6E56 0%, #185FA5 100%)",
    initials: "MA",
    date: "APR 2026",
    metaTech: "Python · FastAPI · Async",
    problem:
      "Security teams were drowning in tool sprawl — running Nuclei, then ZAP, then VirusTotal separately. Results weren't unified. Finding a single vulnerability meant checking 3 different dashboards.",
    solution:
      "Built a Python/FastAPI service with plugin architecture. Async job engine handles multiple scans concurrently. 7+ security adapters (Nuclei, ZAP, Shodan, VirusTotal, Builtin). XSS, SQLi, CSRF plugins with confidence scoring. REST API with structured ScanUnit, Finding, TestCase models.",
    impact:
      "44-test pytest suite with 100% coverage. CLI tool (scan.py) for direct scanning. End-to-end testing against DVWA targets. Demonstrated in Phase 1 & 2 with parallel adapter execution and unified Finding outputs.",
    tech: ["Python", "FastAPI", "Async/Await", "Pytest", "REST API", "Nuclei", "OWASP ZAP", "Shodan", "VirusTotal"],
    github: "https://github.com/Shaheer005",
    live: null,
    borderColor: "#0F6E56",
  },
  {
    id: "sentinel",
    title: "Sentinel",
    subtitle: "Gmail Phishing Defender",
    brief: "Browser extension that detects phishing emails in real time with zero-click scanning.",
    gradient: "linear-gradient(135deg, #185FA5 0%, #534AB7 100%)",
    initials: "S",
    date: "MAR 2026",
    metaTech: "JavaScript · Chrome Extension API",
    problem:
      "Phishing emails trick people because they look legitimate. Users need instant, reliable detection before they open a malicious email.",
    solution:
      "Built a Chrome/Edge extension with 15 client-side detection rules. Zero-click scanning—emails analyzed silently. Color-coded inbox badges (Safe/Suspicious/Phishing) indicate threat level. AI-powered analysis option for Pro subscribers. All scanning runs locally—email never leaves your device.",
    impact:
      "Published to Microsoft Edge Add-ons Store. Node.js backend for Pro features. Vercel-hosted landing page. Protects users from credential harvesting, spoofed senders, tracking pixels, and lookalike domains.",
    tech: ["JavaScript", "Chrome Extension API", "Node.js", "Claude API", "Vercel", "Email Security"],
    github: "https://github.com/Shaheer005",
    live: "https://microsoftedge.microsoft.com",
    liveLabel: "Edge Store",
    borderColor: "#185FA5",
  },
  {
    id: "cipher",
    title: "Classical Cipher Arsenal",
    subtitle: "Cryptanalysis & Encryption Toolkit",
    brief: "Python toolkit for classical cryptography with frequency analysis tools.",
    gradient: "linear-gradient(135deg, #0F6E56 0%, #534AB7 100%)",
    initials: "CCA",
    date: "APR 2026",
    metaTech: "Python · Cryptography",
    problem:
      "Understanding classical ciphers requires implementing multiple encryption methods and having practical tools for cryptanalysis.",
    solution:
      "Comprehensive Python toolkit featuring Caesar, Vigenère, Substitution, Atbash ciphers. Frequency analysis tools for breaking encrypted text. Educational and security research focused.",
    impact:
      "Useful for learning cryptography fundamentals and conducting security research on classical encryption methods.",
    tech: ["Python", "Cryptography", "Frequency Analysis", "Educational"],
    github: "https://github.com/Shaheer005",
    live: null,
    borderColor: "#0F6E56",
  },
  {
    id: "vuln",
    title: "Vuln-Analyzer",
    subtitle: "CLI Web Vulnerability Scanner",
    brief: "Python CLI that scans web targets for XSS, security headers, and misconfiguration vulnerabilities.",
    gradient: "linear-gradient(135deg, #534AB7 0%, #0F6E56 100%)",
    initials: "VA",
    date: "DEC 2025",
    metaTech: "Python · CLI · Security",
    problem:
      "Security researchers and bug bounty hunters need a fast, terminal-native tool to scan web apps for common vulnerabilities without spinning up heavy GUI frameworks.",
    solution:
      "Built a Python CLI that analyzes targets for XSS vectors, missing security headers (CSP, HSTS, X-Frame-Options), and server misconfigurations. Modular scanner with clean structured output.",
    impact:
      "Enables rapid vulnerability triage directly from the terminal. Useful during bug bounty recon and security assessments where speed matters.",
    tech: ["Python", "HTTP/HTTPS", "XSS Detection", "Security Headers", "CLI", "Vulnerability Analysis"],
    github: "https://github.com/Shaheer005/vuln-analyzer",
    live: null,
    borderColor: "#534AB7",
  },
  {
    id: "soc",
    title: "Mini SOC & DFIR Lab",
    subtitle: "Security Operations & Incident Response",
    brief: "Shell-based lab simulating a SOC and DFIR workflow with log parsing, detection rules, and forensic collection.",
    gradient: "linear-gradient(135deg, #185FA5 0%, #0F6E56 100%)",
    initials: "SOC",
    date: "DEC 2025",
    metaTech: "Shell · DFIR · SOC",
    problem:
      "Hands-on SOC and DFIR training requires a realistic environment that replicates log ingestion, alert triage, evidence collection, and incident reporting — not just theory.",
    solution:
      "Developed a shell-based lab with simulated SOC workflows: log parsing, threat detection rules, evidence collection scripts, and DFIR investigation procedures. Includes realistic attack scenarios for practice.",
    impact:
      "Provides a complete training environment for SOC analysts and security students demonstrating log-based detection, forensic artifact collection, and incident documentation.",
    tech: ["Shell", "Linux", "DFIR", "Log Analysis", "Incident Response", "SOC Operations"],
    github: "https://github.com/Shaheer005/Mini-SOC-DFIR-Incident-Response-Lab",
    live: null,
    borderColor: "#185FA5",
  },
  {
    id: "shell",
    title: "Unix Command-Line Shell",
    subtitle: "Custom Shell Implementation",
    brief: "A Unix shell built from scratch supporting built-in commands, I/O piping, and process management.",
    gradient: "linear-gradient(135deg, #0F6E56 0%, #534AB7 100%)",
    initials: "CLI",
    date: "DEC 2025",
    metaTech: "C · Unix · Systems",
    problem:
      "Understanding operating systems at a deep level requires building core primitives from scratch — including a shell that handles process forking, piping, and built-in commands.",
    solution:
      "Implemented a functional Unix shell with built-in support for cd, pwd, exit, and echo; I/O piping between processes; command parsing; and full process lifecycle management via fork/exec.",
    impact:
      "Demonstrates systems-level programming and deep understanding of Unix process model, file descriptors, and shell internals.",
    tech: ["C", "Unix/Linux", "Shell Scripting", "Process Management", "Piping", "Systems Programming"],
    github: "https://github.com/Shaheer005/Command-Line-Shell-Unix-Linux-",
    live: null,
    borderColor: "#0F6E56",
  },
  {
    id: "aiml",
    title: "AI Malware Detection Review",
    subtitle: "Systematic Literature Review",
    brief: "Comprehensive systematic review of AI and ML techniques applied to malware detection research.",
    gradient: "linear-gradient(135deg, #534AB7 0%, #185FA5 100%)",
    initials: "AI",
    date: "DEC 2025",
    metaTech: "Research · ML · Security",
    problem:
      "The explosion of AI/ML research in cybersecurity lacks a consolidated analysis of which techniques are most effective for malware detection, making it hard to identify proven methods and research gaps.",
    solution:
      "Conducted a systematic literature review: defined search queries, screened 50+ papers, extracted data on ML techniques (CNN, RNN, Random Forest, SVM), datasets used, detection rates, and limitations.",
    impact:
      "Produced a structured analysis mapping AI techniques to malware families, identifying research gaps and providing actionable recommendations for future AI-driven malware detection work.",
    tech: ["Machine Learning", "Python", "Research Methodology", "Data Analysis", "Cybersecurity", "NLP"],
    github: "https://github.com/Shaheer005/AI-Malware-Detection-Systematic-Review",
    live: null,
    borderColor: "#534AB7",
  },
];

export default function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [touchExpanded, setTouchExpanded] = useState<string | null>(null);

  const handleMouseEnter = (id: string) => setExpanded(id);
  const handleMouseLeave = () => setExpanded(null);
  const handleClick = (id: string) => setTouchExpanded(touchExpanded === id ? null : id);

  return (
    <section id="projects" style={{ background: "#0F1419", padding: "6rem 1.5rem" }}>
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
            Featured Projects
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
          <p style={{ fontSize: "17px", color: "#9ca3af" }}>
            Security systems and tools shipped to production
          </p>
        </div>

        {/* Grid */}
        <div
          className="projects-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
            gap: "2rem",
            alignItems: "start",
          }}
        >
          {projects.map((p) => {
            const isExpanded = expanded === p.id || touchExpanded === p.id;
            return (
              <div
                key={p.id}
                onMouseEnter={() => handleMouseEnter(p.id)}
                onMouseLeave={handleMouseLeave}
                onClick={() => handleClick(p.id)}
                style={{
                  background: isExpanded ? "#1f2635" : "#1a1f2e",
                  border: `2px solid ${isExpanded ? "#185FA5" : p.borderColor}`,
                  borderRadius: "12px",
                  padding: "2rem",
                  cursor: "default",
                  transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
                  transform: isExpanded ? "scale(1.02) translateY(-4px)" : "none",
                  boxShadow: isExpanded
                    ? "0 20px 50px rgba(83,74,183,0.28)"
                    : "0 2px 10px rgba(0,0,0,0.2)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Thumbnail */}
                <div
                  style={{
                    background: p.gradient,
                    height: isExpanded ? "120px" : "160px",
                    borderRadius: "8px",
                    marginBottom: "1.5rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "height 0.7s ease",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontSize: "44px",
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.22)",
                      letterSpacing: "-2px",
                    }}
                  >
                    {p.initials}
                  </span>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06) 0%, transparent 70%)",
                    }}
                  />
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "22px",
                    fontWeight: 600,
                    color: "#185FA5",
                    marginBottom: "0.35rem",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ fontSize: "13px", color: "#534AB7", marginBottom: "0.5rem", fontStyle: "italic" }}>
                  {p.subtitle}
                </p>

                {/* Meta */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "12px",
                    color: "#9ca3af",
                    marginBottom: "0.75rem",
                  }}
                >
                  <span>{p.date}</span>
                  <span>{p.metaTech}</span>
                </div>

                {/* Brief (collapsed) */}
                {!isExpanded && (
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: 1.6,
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {p.brief}
                  </p>
                )}

                {/* Expanded content */}
                {isExpanded && (
                  <div style={{ marginTop: "0.5rem" }}>
                    <div style={{ marginBottom: "1rem" }}>
                      <span
                        style={{
                          display: "block",
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#534AB7",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          marginBottom: "0.4rem",
                        }}
                      >
                        Problem
                      </span>
                      <p style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.6 }}>
                        {p.problem}
                      </p>
                    </div>

                    <div style={{ marginBottom: "1rem" }}>
                      <span
                        style={{
                          display: "block",
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#0F6E56",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          marginBottom: "0.4rem",
                        }}
                      >
                        Solution
                      </span>
                      <p style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.6 }}>
                        {p.solution}
                      </p>
                    </div>

                    <div style={{ marginBottom: "1.25rem" }}>
                      <span
                        style={{
                          display: "block",
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#185FA5",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          marginBottom: "0.4rem",
                        }}
                      >
                        Impact
                      </span>
                      <p style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.6 }}>
                        {p.impact}
                      </p>
                    </div>

                    {/* Tech badges */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.25rem" }}>
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          style={{
                            background: "rgba(83,74,183,0.18)",
                            color: "#534AB7",
                            fontSize: "11px",
                            fontWeight: 600,
                            padding: "0.25rem 0.7rem",
                            borderRadius: "20px",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.4rem",
                            padding: "0.55rem 1.1rem",
                            borderRadius: "8px",
                            border: "1px solid #185FA5",
                            color: "#185FA5",
                            fontSize: "13px",
                            fontWeight: 600,
                            textDecoration: "none",
                            transition: "all 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#185FA5";
                            e.currentTarget.style.color = "#fff";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = "#185FA5";
                          }}
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                          </svg>
                          GitHub
                        </a>
                      )}
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.4rem",
                            padding: "0.55rem 1.1rem",
                            borderRadius: "8px",
                            background: "#185FA5",
                            color: "#fff",
                            fontSize: "13px",
                            fontWeight: 600,
                            textDecoration: "none",
                            transition: "all 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#1050a0";
                            e.currentTarget.style.boxShadow = "0 4px 15px rgba(24,95,165,0.4)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "#185FA5";
                            e.currentTarget.style.boxShadow = "none";
                          }}
                        >
                          ↗ {p.liveLabel || "Live Demo"}
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Expand hint when collapsed */}
                {!isExpanded && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1rem",
                      right: "1.25rem",
                      color: "#534AB7",
                      fontSize: "11px",
                      fontWeight: 600,
                    }}
                  >
                    + Details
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
