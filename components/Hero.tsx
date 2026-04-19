"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronDown, CheckCircle, Loader2, Sparkles } from "lucide-react";
import { STATS, PROGRAMS } from "@/lib/data";

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started.current) return;
      started.current = true;
      const dur = 1800, steps = 60, inc = target / steps;
      let cur = 0;
      const t = setInterval(() => { cur += inc; if (cur >= target) { setCount(target); clearInterval(t); } else setCount(Math.floor(cur)); }, dur / steps);
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

function EnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [prog, setProg] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false); setDone(true);
    setTimeout(() => { setDone(false); setName(""); setPhone(""); setProg(""); }, 4000);
  };
  return (
    <div className="glass-card" style={{ padding: "0", overflow: "hidden", boxShadow: "var(--shadow-2xl), 0 0 0 1px rgba(255,255,255,0.8)" }}>
      {/* Gradient header */}
      <div style={{ background: "var(--grad-primary)", padding: "24px 28px 20px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-30px", right: "-30px", width: "120px", height: "120px", borderRadius: "50%", background: "rgba(99,102,241,0.3)", filter: "blur(40px)" }} />
        <div style={{ position: "absolute", bottom: "-20px", left: "20px", width: "80px", height: "80px", borderRadius: "50%", background: "rgba(59,130,246,0.25)", filter: "blur(30px)" }} />
        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: "4px", position: "relative" }}>Quick Enquiry</p>
        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "22px", fontWeight: 800, color: "#fff", margin: 0, position: "relative" }}>Get the Brochure Free</h3>
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", marginTop: "4px", position: "relative" }}>Counsellor replies within 24 hours</p>
      </div>
      <div style={{ padding: "24px 28px 28px" }}>
        {done && (
          <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "linear-gradient(135deg,#f0fdf4,#dcfce7)", border: "1px solid #86efac", borderRadius: "12px", padding: "12px 16px", marginBottom: "16px", fontSize: "14px", color: "#15803d", fontWeight: 500 }}>
            <CheckCircle size={16} /> We'll be in touch soon!
          </div>
        )}
        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input required className="input-base" placeholder="Full Name *" value={name} onChange={e => setName(e.target.value)} style={{ background: "var(--off-white)" }} />
          <input required className="input-base" type="tel" placeholder="WhatsApp Number *" value={phone} onChange={e => setPhone(e.target.value)} style={{ background: "var(--off-white)" }} />
          <select className="input-base" value={prog} onChange={e => setProg(e.target.value)} style={{ color: prog ? "var(--text-primary)" : "var(--text-muted)", background: "var(--off-white)" }}>
            <option value="">Course of Interest (Optional)</option>
            <optgroup label="B.Tech"><option>Data Science</option><option>CSE-AI</option><option>CSE-AI/ML</option><option>AI/ML</option><option>CSE</option><option>IT</option><option>Big Data Analytics</option><option>Computer Engineering</option></optgroup>
            <optgroup label="BCA"><option>Full Stack Development</option><option>Cloud & DevOps</option><option>Mobile Development</option></optgroup>
            <optgroup label="Executive MBA"><option>Technology Leadership</option><option>AI for Business</option></optgroup>
          </select>
          <button type="submit" className="btn-blue" disabled={loading} style={{ width: "100%", padding: "14px", fontSize: "15px", marginTop: "4px", opacity: loading ? 0.75 : 1 }}>
            {loading ? <><Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> Sending…</> : <><ArrowRight size={15} /> Download Brochure</>}
          </button>
          <button type="button" className="btn-secondary" style={{ width: "100%", padding: "12px" }} onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            Enquire Now
          </button>
          <p style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "center", lineHeight: 1.5 }}>No spam. By proceeding you agree to our Terms & Privacy Policy.</p>
        </form>
        <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <span style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>Recognised by:</span>
          {["UGC", "NSDC", "Times of India"].map(r => (
            <span key={r} style={{ fontSize: "11px", fontWeight: 700, color: "var(--navy-700)", background: "var(--navy-50)", borderRadius: "100px", padding: "3px 10px", border: "1px solid var(--navy-100)" }}>{r}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Programs Cards Section ───────────────────────────────── */
export function ProgramsSection() {
  const imgs = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80",
  ];
  const accs = [
    { from: "#2563eb", to: "#4f46e5" },
    { from: "#059669", to: "#0891b2" },
    { from: "#d97706", to: "#dc2626" },
  ];

  return (
    <section id="programs" style={{ padding: "100px 0", background: "var(--off-white)", position: "relative", overflow: "hidden" }}>
      {/* Decorative bg blobs */}
      <div className="blob" style={{ width: "500px", height: "500px", background: "rgba(219,234,254,0.5)", top: "-100px", right: "-100px" }} />
      <div className="blob" style={{ width: "400px", height: "400px", background: "rgba(238,242,255,0.4)", bottom: "-100px", left: "-100px" }} />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-badge">Degree Programs</div>
          <h2 style={{ fontSize: "clamp(30px,4vw,48px)", fontWeight: 800, marginBottom: "16px" }}>
            Choose Your <span className="gradient-text">Program</span>
          </h2>
          <p style={{ fontSize: "17px", color: "var(--text-secondary)", maxWidth: "480px", margin: "0 auto", lineHeight: 1.8 }}>
            UGC-approved programs designed by IIT-IIM graduates — built for the jobs of tomorrow.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "28px" }}>
          {PROGRAMS.map((p, i) => (
            <div key={p.id}
              onClick={() => document.getElementById("curriculum")?.scrollIntoView({ behavior: "smooth" })}
              style={{ background: "var(--white)", borderRadius: "24px", overflow: "hidden", border: "1px solid var(--border)", boxShadow: "var(--shadow-md)", transition: "all 0.32s cubic-bezier(0.4,0,0.2,1)", cursor: "pointer" }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-8px) scale(1.01)"; el.style.boxShadow = "var(--shadow-2xl)"; el.style.borderColor = "transparent"; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ""; el.style.boxShadow = "var(--shadow-md)"; el.style.borderColor = "var(--border)"; }}>
              {/* Image with gradient overlay */}
              <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
                <img src={imgs[i]} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.08)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "")} />
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.2) 60%, transparent 100%)` }} />
                {/* Duration badge */}
                <div style={{ position: "absolute", top: "16px", right: "16px", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: "100px", padding: "5px 14px", fontSize: "12px", fontWeight: 700, color: "#fff" }}>{p.duration}</div>
                {/* Title */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 22px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: `linear-gradient(135deg,${accs[i].from},${accs[i].to})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>{p.icon}</div>
                    <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "22px", fontWeight: 800, color: "#fff", margin: 0 }}>{p.title}</h3>
                  </div>
                </div>
              </div>
              {/* Body */}
              <div style={{ padding: "22px 22px 24px" }}>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "16px" }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontSize: "11px", fontWeight: 700, color: accs[i].from, background: `${accs[i].from}12`, borderRadius: "100px", padding: "4px 11px", border: `1px solid ${accs[i].from}25` }}>{t}</span>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", fontWeight: 700, background: `linear-gradient(135deg,${accs[i].from},${accs[i].to})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Explore Curriculum <ArrowRight size={14} style={{ color: accs[i].from, flexShrink: 0 }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width:860px) { #programs .container > div:last-child { grid-template-columns:1fr !important; } }
      `}</style>
    </section>
  );
}

/* ── Hero ─────────────────────────────────────────────────── */
export default function Hero() {
  const heroImgs = [
    { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&q=80", label: "Smart Classroom" },
    { src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&q=80", label: "Student Life" },
    { src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&q=80", label: "Industry Internship" },
  ];

  return (
    <section id="hero" style={{ padding: "88px 0 72px", background: "var(--grad-hero)", position: "relative", overflow: "hidden" }}>
      {/* Decorative blobs */}
      <div className="blob" style={{ width: "600px", height: "600px", background: "rgba(219,234,254,0.6)", top: "-200px", right: "-150px", animation: "float 8s ease-in-out infinite" }} />
      <div className="blob" style={{ width: "400px", height: "400px", background: "rgba(238,242,255,0.5)", bottom: "-100px", left: "-100px", animation: "float 6s ease-in-out 2s infinite" }} />
      {/* Grid pattern */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(13,27,42,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(13,27,42,0.03) 1px,transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "64px", alignItems: "start" }}>

          {/* Left */}
          <div>
            {/* Badge */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "var(--grad-primary)", borderRadius: "100px", padding: "7px 18px", marginBottom: "28px", boxShadow: "var(--shadow-navy)" }}>
              <Sparkles size={13} color="#fbbf24" />
              <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.5px", color: "#fff" }}>UGC Approved · Applications Open 2025</span>
              <span className="pulse-dot" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#4ade80", flexShrink: 0 }} />
            </div>

            {/* Headline */}
            <h1 style={{ fontSize: "clamp(38px,5vw,62px)", fontWeight: 800, lineHeight: 1.06, marginBottom: "24px", maxWidth: "580px" }}>
              Best Industry-Ready<br />
              <span className="shimmer-text">B.Tech &amp; Degree</span><br />
              <span style={{ color: "var(--navy-800)" }}>Programs in India</span>
            </h1>

            <p style={{ fontSize: "18px", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "38px", maxWidth: "500px" }}>
              8 specializations · IIT-IIM curriculum · Real internships from Year 2 · Across 15+ states in India
            </p>

            {/* CTA row */}
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "56px" }}>
              <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="btn-primary" style={{ padding: "15px 32px", fontSize: "16px" }}>
                Download Brochure <ArrowRight size={17} />
              </button>
              <button onClick={() => document.getElementById("programs")?.scrollIntoView({ behavior: "smooth" })} className="btn-secondary" style={{ padding: "15px 26px", fontSize: "16px" }}>
                Explore Programs <ChevronDown size={17} />
              </button>
            </div>

            {/* Stats — glass tiles */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px", marginBottom: "44px" }}>
              {STATS.map((s, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.75)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.9)", borderRadius: "16px", padding: "18px 12px", textAlign: "center", boxShadow: "var(--shadow-sm), inset 0 1px 0 rgba(255,255,255,0.9)", transition: "all 0.25s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-3px)"; el.style.boxShadow = "var(--shadow-md)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ""; el.style.boxShadow = "var(--shadow-sm), inset 0 1px 0 rgba(255,255,255,0.9)"; }}>
                  <div className="counter-num" style={{ fontSize: "28px", background: "var(--grad-vivid)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    <Counter target={s.value} suffix={s.suffix} />
                  </div>
                  <div style={{ fontSize: "10.5px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.6px", marginTop: "4px", fontWeight: 600 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Image collage */}
            <div style={{ display: "flex", gap: "12px" }}>
              {heroImgs.map((img, i) => (
                <div key={i} style={{ flex: 1, borderRadius: "16px", overflow: "hidden", height: "120px", position: "relative", boxShadow: "var(--shadow-lg)", border: "2px solid rgba(255,255,255,0.8)", transition: "all 0.3s", cursor: "pointer" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "scale(1.04)"; el.style.zIndex = "2"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ""; el.style.zIndex = ""; }}>
                  <img src={img.src} alt={img.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(10,22,40,0.7) 0%,transparent 55%)" }} />
                  <span style={{ position: "absolute", bottom: "9px", left: "11px", color: "#fff", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2px" }}>{img.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div style={{ position: "sticky", top: "86px" }}>
            <EnquiryForm />
            {/* Social proof */}
            <div style={{ marginTop: "14px", padding: "16px 18px", background: "var(--grad-primary)", borderRadius: "16px", display: "flex", alignItems: "center", gap: "14px", boxShadow: "var(--shadow-navy)" }}>
              <div style={{ display: "flex" }}>
                {["RS","PN","AG","MK"].map((init, i) => (
                  <div key={i} style={{ width: "32px", height: "32px", borderRadius: "50%", background: ["#3b82f6","#10b981","#f59e0b","#8b5cf6"][i], border: "2.5px solid rgba(255,255,255,0.3)", marginLeft: i ? "-8px" : 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontSize: "11px", fontWeight: 700, color: "#fff", flexShrink: 0 }}>{init}</div>
                ))}
              </div>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.85)", lineHeight: 1.4, margin: 0 }}>
                <strong style={{ color: "#fff" }}>500+ students</strong> enrolled this year
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width:900px) {
          #hero .container > div { grid-template-columns:1fr !important; }
          #hero .container > div > div:last-child { position:static !important; }
        }
        @media (max-width:600px) {
          #hero .container > div > div:first-child > div:nth-child(5) { grid-template-columns:repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  );
}
