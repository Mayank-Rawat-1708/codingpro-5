"use client";
import { useState } from "react";
import { Star, Plus, Minus, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { TESTIMONIALS, FAQS } from "@/lib/data";

/* ── Testimonials ─────────────────────────────────────────── */
export function Testimonials() {
  const avatarColors = ["#3b82f6","#10b981","#f59e0b","#8b5cf6","#ec4899","#0891b2"];
  return (
    <section id="testimonials" style={{ padding: "100px 0", background: "var(--white)", position: "relative", overflow: "hidden" }}>
      <div className="blob" style={{ width: "500px", height: "500px", background: "rgba(238,242,255,0.5)", top: "-100px", left: "-150px" }} />
      <div className="container" style={{ position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <div className="section-badge">Student Stories</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, marginBottom: "14px" }}>
            Why Students Love <span className="gradient-text">CodingPro</span>
          </h2>
          <p style={{ fontSize: "17px", color: "var(--text-secondary)", maxWidth: "420px", margin: "0 auto", lineHeight: 1.8 }}>
            Real outcomes. Real students. Real placements.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "22px" }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="card" style={{ padding: "30px 26px", display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Gradient quote mark */}
              <div style={{ fontFamily: "Georgia,serif", fontSize: "56px", lineHeight: 0.8, height: "32px", background: "var(--grad-vivid)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "4px" }}>"</div>
              <div style={{ display: "flex", gap: "3px" }}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} fill="#fbbf24" color="#fbbf24" />
                ))}
              </div>
              <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: 1.78, flex: 1, margin: 0 }}>
                {t.text}
              </p>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "18px", display: "flex", alignItems: "center", gap: "13px" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: `linear-gradient(135deg,${avatarColors[i]},${avatarColors[(i+2)%avatarColors.length]})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontSize: "14px", fontWeight: 700, color: "#fff", flexShrink: 0, boxShadow: "var(--shadow-sm)" }}>
                  {t.name.split(" ").map(n => n[0]).join("").slice(0,2)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "14px" }}>{t.name}</div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{t.role}</div>
                  <div style={{ fontSize: "11.5px", color: "var(--navy-600)", fontWeight: 700, marginTop: "2px" }}>{t.program}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────────── */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" style={{ padding: "100px 0", background: "var(--off-white)", position: "relative", overflow: "hidden" }}>
      <div className="blob" style={{ width: "400px", height: "400px", background: "rgba(219,234,254,0.5)", bottom: "-100px", right: "-100px" }} />
      <div className="container" style={{ position: "relative" }}>
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div className="section-badge">FAQ</div>
            <h2 style={{ fontSize: "clamp(26px,3.8vw,44px)", fontWeight: 800, marginBottom: "14px" }}>
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p style={{ fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.8 }}>
              Everything you need to know before taking the leap.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={i} style={{ background: isOpen ? "var(--white)" : "var(--white)", border: `1.5px solid ${isOpen ? "var(--navy-200,#b8d0f0)" : "var(--border)"}`, borderRadius: "18px", overflow: "hidden", boxShadow: isOpen ? "var(--shadow-md)" : "var(--shadow-xs)", transition: "all 0.28s cubic-bezier(0.4,0,0.2,1)" }}>
                  <button onClick={() => setOpen(isOpen ? null : i)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", background: "transparent", border: "none", cursor: "pointer", gap: "16px", fontFamily: "var(--font-body)", textAlign: "left" }}>
                    <span style={{ fontSize: "15px", fontWeight: 600, color: isOpen ? "var(--navy-800)" : "var(--text-primary)", lineHeight: 1.5 }}>{faq.q}</span>
                    <span style={{ width: "30px", height: "30px", borderRadius: "50%", flexShrink: 0, background: isOpen ? "var(--grad-primary)" : "var(--gray-100)", border: isOpen ? "none" : "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: isOpen ? "#fff" : "var(--text-secondary)", transition: "all 0.25s", boxShadow: isOpen ? "var(--shadow-navy)" : "none" }}>
                      {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                    </span>
                  </button>
                  <div className={`faq-body${isOpen ? " open" : ""}`}>
                    <p style={{ padding: "0 24px 22px", fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: 1.8, margin: 0 }}>{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CTA Banner ───────────────────────────────────────────── */
export function CTABanner() {
  return (
    <section id="contact" style={{ padding: "0 0 100px" }}>
      <div className="container">
        <div style={{ background: "var(--grad-primary)", borderRadius: "28px", padding: "80px 60px", textAlign: "center", position: "relative", overflow: "hidden", boxShadow: "var(--shadow-glow), var(--shadow-2xl)" }}>
          {/* Decorative elements */}
          <div className="blob" style={{ width: "500px", height: "500px", background: "rgba(99,102,241,0.3)", top: "-150px", right: "-100px", filter: "blur(80px)" }} />
          <div className="blob" style={{ width: "400px", height: "400px", background: "rgba(59,130,246,0.2)", bottom: "-100px", left: "-100px", filter: "blur(60px)" }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 1px 1px,rgba(255,255,255,0.04) 1px,transparent 0)", backgroundSize: "36px 36px" }} />
          {/* Decorative rings */}
          {[220,380,540].map((size, i) => (
            <div key={i} style={{ position: "absolute", top: "50%", left: "50%", width: `${size}px`, height: `${size}px`, transform: "translate(-50%,-50%)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "50%", pointerEvents: "none" }} />
          ))}

          <p style={{ fontSize: "11.5px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginBottom: "18px", position: "relative" }}>Applications Open 2025</p>
          <h2 style={{ fontSize: "clamp(30px,4.5vw,52px)", fontWeight: 800, color: "#fff", marginBottom: "18px", position: "relative" }}>
            Experience the Future<br />of Education
          </h2>
          <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.7)", maxWidth: "480px", margin: "0 auto 40px", lineHeight: 1.8, position: "relative" }}>
            Join 500+ students already learning with CodingPro's industry-aligned programs across India.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap", position: "relative" }}>
            <button onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })} style={{ padding: "16px 36px", borderRadius: "14px", border: "none", background: "#fff", color: "var(--navy-900)", fontSize: "16px", fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.25s", display: "flex", alignItems: "center", gap: "8px", boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-3px)"; el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.28)"; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ""; el.style.boxShadow = "0 8px 32px rgba(0,0,0,0.2)"; }}>
              Download Brochure <ArrowRight size={18} />
            </button>
            <button onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })} style={{ padding: "16px 36px", borderRadius: "14px", background: "rgba(255,255,255,0.12)", color: "#fff", border: "1.5px solid rgba(255,255,255,0.3)", fontSize: "16px", fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.25s", backdropFilter: "blur(10px)" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.2)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)"; }}>
              Enquire Now
            </button>
          </div>

          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px", marginTop: "48px", paddingTop: "36px", borderTop: "1px solid rgba(255,255,255,0.1)", position: "relative" }}>
            {["✓ UGC Approved","✓ NSDC Recognised","✓ Times of India","✓ Economic Times"].map(t => (
              <span key={t} style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ───────────────────────────────────────────────── */
export function Footer() {
  const scrollTo = (href: string) => { if (href.startsWith("#")) { const el = document.querySelector(href); if (el) el.scrollIntoView({ behavior: "smooth" }); } };
  const offerings = [["Campus Training","#"],["Professional Training","#"],["AI Campus","#ai-tools"],["B.Tech","#curriculum"],["BCA","#curriculum"],["For Universities","#"],["EMBA (Students)","#curriculum"],["EMBA (Corporate)","#"]];
  const company   = [["About Us","#"],["Contact Us","#contact"],["Blog","#"],["Our Team","#mentors"],["Privacy Policy","#"],["Terms & Conditions","#"],["FAQ","#faq"]];

  return (
    <footer style={{ background: "var(--navy-950)", color: "#fff", padding: "72px 0 36px", position: "relative", overflow: "hidden" }}>
      {/* Decorative top gradient line */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "var(--grad-vivid)" }} />
      <div className="blob" style={{ width: "600px", height: "400px", background: "rgba(30,58,138,0.3)", top: "-100px", left: "-200px", filter: "blur(100px)", opacity: 0.6 }} />
      <div className="blob" style={{ width: "400px", height: "400px", background: "rgba(79,70,229,0.2)", bottom: "0", right: "-100px", filter: "blur(80px)", opacity: 0.5 }} />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "300px 1fr 1fr 200px", gap: "52px", marginBottom: "52px" }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: "var(--font-heading)", fontSize: "24px", fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "14px" }}>
              Coding<span style={{ background: "var(--grad-blue)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Pro</span>
            </div>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", lineHeight: 1.75, marginBottom: "22px" }}>
              Managed by CODE4BOTS TECHNOLOGIES PVT LTD
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
              {[{ Icon: Phone, text: "+91 98198 04464", href: "tel:+919819804464" }, { Icon: Mail, text: "support@codingpro.online", href: "mailto:support@codingpro.online" }, { Icon: MapPin, text: "Devraj Mall, Ahmedabad 382350", href: "#" }].map(({ Icon, text, href }) => (
                <a key={text} href={href} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "13px", color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.85)"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.45)"}>
                  <Icon size={14} style={{ color: "var(--cyan-400)", marginTop: "2px", flexShrink: 0 }} /> {text}
                </a>
              ))}
            </div>
          </div>

          {/* Offerings */}
          <div>
            <h4 style={{ fontSize: "11.5px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "20px" }}>Offerings</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
              {offerings.map(([label, href]) => (
                <button key={label} onClick={() => scrollTo(href)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "rgba(255,255,255,0.5)", textAlign: "left", padding: 0, fontFamily: "var(--font-body)", transition: "color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#fff"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontSize: "11.5px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "20px" }}>Company</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
              {company.map(([label, href]) => (
                <button key={label} onClick={() => scrollTo(href)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "rgba(255,255,255,0.5)", textAlign: "left", padding: 0, fontFamily: "var(--font-body)", transition: "color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#fff"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Social + CTAs */}
          <div>
            <h4 style={{ fontSize: "11.5px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "20px" }}>Follow Us</h4>
            <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
              {[{ href: "https://www.instagram.com/codingpro.online/", emoji: "📸", label: "Instagram" }, { href: "https://www.facebook.com/p/Coding-Pro-100063771714687/", emoji: "👥", label: "Facebook" }, { href: "https://www.linkedin.com/company/codingprofessional/", emoji: "💼", label: "LinkedIn" }].map(({ href, emoji, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px", transition: "all 0.2s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,0.15)"; el.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,0.07)"; el.style.transform = ""; }}>
                  {emoji}
                </a>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <button onClick={() => {}} style={{ width: "100%", padding: "12px", background: "var(--grad-blue)", color: "#fff", borderRadius: "12px", fontSize: "14px", fontWeight: 600, fontFamily: "var(--font-body)", border: "none", cursor: "pointer", transition: "all 0.2s", boxShadow: "var(--shadow-blue)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; }}>
                Create Account
              </button>
              <button onClick={() => {}} style={{ width: "100%", padding: "12px", background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.65)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "12px", fontSize: "14px", fontFamily: "var(--font-body)", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)"; }}>
                Sign In
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.28)" }}>© {new Date().getFullYear()} CodingPro · CODE4BOTS TECHNOLOGIES PVT LTD. All rights reserved.</p>
          <div style={{ display: "flex", gap: "22px" }}>
            {["Privacy Policy","Terms & Conditions"].map(t => (
              <a key={t} href="#" style={{ fontSize: "13px", color: "rgba(255,255,255,0.28)", transition: "color 0.15s" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.28)"}>
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width:1000px) { footer .container > div:first-child { grid-template-columns:1fr 1fr !important; } }
        @media (max-width:600px) { footer { padding:48px 0 28px !important; } footer .container > div:first-child { grid-template-columns:1fr !important; } }
      `}</style>
    </footer>
  );
}
