"use client";
import { useState, useEffect } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormState>("idle");

  useEffect(() => {
    const handler = (e: Event) => {
      const serviceValue = (e as CustomEvent<string>).detail;
      setForm((prev) => ({ ...prev, projectType: serviceValue }));
    };
    window.addEventListener("prefill-service", handler);
    return () => window.removeEventListener("prefill-service", handler);
  }, []);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email";
    if (!form.message.trim()) e.message = "Please tell me about your project";
    return e;
  };

  // Replace "YOUR_FORMSPREE_ID" with the ID from formspree.io after signing up
  const FORMSPREE_ID = "YOUR_FORMSPREE_ID";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus("loading");
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setStatus("success");
        setTimeout(() => {
          setStatus("idle");
          setForm({ name: "", email: "", phone: "", projectType: "", budget: "", message: "" });
        }, 3500);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    height: "48px",
    background: "#0F1419",
    border: `1px solid ${errors[field] ? "#ef4444" : "#2A2F3A"}`,
    borderRadius: "8px",
    padding: "0 1rem",
    fontSize: "14px",
    color: "#fff",
    fontFamily: "'Space Grotesk', sans-serif",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  });

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    color: "#5F5E5A",
    marginBottom: "6px",
  };

  const fieldWrap: React.CSSProperties = { marginBottom: "1.25rem" };

  return (
    <section
      id="contact"
      style={{
        background: "linear-gradient(135deg, #0F1419 0%, rgba(24,95,165,0.06) 100%)",
        borderTop: "3px solid #534AB7",
        padding: "6rem 1.5rem",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <h2
            style={{
              fontSize: "clamp(26px, 4vw, 36px)",
              fontWeight: 700,
              color: "#534AB7",
              fontFamily: "'Space Grotesk', sans-serif",
              marginBottom: "0.5rem",
            }}
          >
            Let&apos;s Secure Your Systems
          </h2>
          <div style={{ width: "100px", height: "4px", background: "#185FA5", borderRadius: "2px", margin: "0 auto 1rem" }} />
          <p style={{ fontSize: "18px", color: "#5F5E5A" }}>
            Ready to stop worrying about vulnerabilities? Tell me what you&apos;re building.
          </p>
        </div>

        <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap" }}>
          {/* Form */}
          <div style={{ flex: "1 1 400px" }}>
            <div
              style={{
                background: "#1a1f2e",
                border: "1px solid #0F6E56",
                borderRadius: "12px",
                padding: "2rem",
              }}
            >
              {status === "success" ? (
                <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div style={{ fontSize: "48px", marginBottom: "1rem" }}>✅</div>
                  <p style={{ fontSize: "16px", color: "#0F6E56", fontWeight: 600 }}>
                    Message sent successfully!
                  </p>
                  <p style={{ fontSize: "14px", color: "#5F5E5A", marginTop: "0.5rem" }}>
                    I&apos;ve received your message and will get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div style={fieldWrap}>
                    <label style={labelStyle}>Full Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      style={inputStyle("name")}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#185FA5";
                        e.target.style.boxShadow = "0 0 10px rgba(24,95,165,0.2)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = errors.name ? "#ef4444" : "#2A2F3A";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                    {errors.name && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.name}</p>}
                  </div>

                  <div style={fieldWrap}>
                    <label style={labelStyle}>Email Address *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your.email@example.com"
                      style={inputStyle("email")}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#185FA5";
                        e.target.style.boxShadow = "0 0 10px rgba(24,95,165,0.2)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = errors.email ? "#ef4444" : "#2A2F3A";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                    {errors.email && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.email}</p>}
                  </div>

                  <div style={fieldWrap}>
                    <label style={labelStyle}>Phone Number (Optional)</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+92 300 1234567"
                      style={inputStyle("phone")}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#185FA5";
                        e.target.style.boxShadow = "0 0 10px rgba(24,95,165,0.2)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#2A2F3A";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                  </div>

                  <div style={fieldWrap}>
                    <label style={labelStyle}>What type of work are you interested in?</label>
                    <select
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      style={{ ...inputStyle("projectType"), cursor: "pointer" }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#185FA5";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#2A2F3A";
                      }}
                    >
                      <option value="" disabled>Select an option...</option>
                      <option value="security-tool">Security Tool Development</option>
                      <option value="consulting">Consulting & Assessment</option>
                      <option value="fullstack">Full-Stack Development</option>
                      <option value="automation">Automation & Integration</option>
                      <option value="custom">Custom Solution</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div style={fieldWrap}>
                    <label style={labelStyle}>Budget Range (Optional)</label>
                    <select
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      style={{ ...inputStyle("budget"), cursor: "pointer" }}
                      onFocus={(e) => { e.target.style.borderColor = "#185FA5"; }}
                      onBlur={(e) => { e.target.style.borderColor = "#2A2F3A"; }}
                    >
                      <option value="" disabled>Select a range...</option>
                      <option value="50-500">$50 – $500</option>
                      <option value="500-1k">$500 – $1,000</option>
                      <option value="1k-5k">$1,000 – $5,000</option>
                      <option value="5k-10k">$5,000 – $10,000</option>
                      <option value="10k+">$10,000+</option>
                      <option value="custom">Custom / Not Sure</option>
                    </select>
                  </div>

                  <div style={fieldWrap}>
                    <label style={labelStyle}>Tell Me About Your Project *</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="What's the problem you're trying to solve? What do you envision?"
                      rows={5}
                      style={{
                        ...inputStyle("message"),
                        height: "120px",
                        padding: "1rem",
                        resize: "vertical",
                        lineHeight: 1.6,
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#185FA5";
                        e.target.style.boxShadow = "0 0 10px rgba(24,95,165,0.2)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = errors.message ? "#ef4444" : "#2A2F3A";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                    {errors.message && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    style={{
                      width: "100%",
                      padding: "1rem",
                      background: status === "loading" ? "#1050a0" : "#185FA5",
                      color: "#fff",
                      fontSize: "16px",
                      fontWeight: 600,
                      borderRadius: "8px",
                      border: "none",
                      cursor: status === "loading" ? "not-allowed" : "pointer",
                      opacity: status === "loading" ? 0.8 : 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      transition: "all 0.2s",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                    onMouseEnter={(e) => {
                      if (status !== "loading") {
                        e.currentTarget.style.background = "#1050a0";
                        e.currentTarget.style.boxShadow = "0 0 20px rgba(24,95,165,0.3)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (status !== "loading") {
                        e.currentTarget.style.background = "#185FA5";
                        e.currentTarget.style.boxShadow = "none";
                      }
                    }}
                  >
                    {status === "loading" ? (
                      <>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          style={{ animation: "spin-slow 1s linear infinite" }}
                        >
                          <circle cx="12" cy="12" r="10" strokeOpacity="0.3"/>
                          <path d="M12 2a10 10 0 0110 10"/>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Contact info */}
          <div className="contact-info-col" style={{ flex: "0 1 360px" }}>
            <div
              style={{
                background: "#1a1f2e",
                border: "1px solid #185FA5",
                borderRadius: "12px",
                padding: "2rem",
              }}
            >
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#185FA5",
                  marginBottom: "1.5rem",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                Other Ways to Reach Me
              </h3>

              {[
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="4" width="20" height="16" rx="2"/>
                      <path d="M2 8l10 7 10-7"/>
                    </svg>
                  ),
                  label: "Email",
                  value: "shaheer05ahmed@gmail.com",
                  href: "mailto:shaheer05ahmed@gmail.com",
                  color: "#185FA5",
                },
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013 5.18 2 2 0 015 3h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L9.09 10.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  ),
                  label: "Phone",
                  value: "+92 340 211 4381",
                  href: "tel:+923402114381",
                  color: "#534AB7",
                },
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  ),
                  label: "LinkedIn",
                  value: "linkedin.com/in/shaheer-ahmed",
                  href: "https://linkedin.com/in/shaheer-ahmed",
                  color: "#0F6E56",
                },
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  ),
                  label: "GitHub",
                  value: "github.com/shaheer-ahmed",
                  href: "https://github.com/shaheer-ahmed",
                  color: "#5F5E5A",
                },
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10 9 9 9 8 9"/>
                    </svg>
                  ),
                  label: "Download CV",
                  value: "View my full resume and experience",
                  href: "/ShaheerAhmed_CV.pdf",
                  download: true,
                  color: "#185FA5",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "1.5rem" }}
                >
                  <div style={{ color: item.color, flexShrink: 0, marginTop: "2px" }}>{item.icon}</div>
                  <div>
                    <p style={{ fontSize: "12px", fontWeight: 600, color: "#5F5E5A", marginBottom: "3px" }}>
                      {item.label}
                    </p>
                    <a
                      href={item.href}
                      target={item.download ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      download={item.download}
                      style={{
                        fontSize: "14px",
                        color: "#9ca3af",
                        textDecoration: "none",
                        transition: "color 0.2s",
                        wordBreak: "break-all",
                      }}
                      onMouseEnter={(e) => { (e.target as HTMLElement).style.color = item.color; }}
                      onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "#9ca3af"; }}
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
