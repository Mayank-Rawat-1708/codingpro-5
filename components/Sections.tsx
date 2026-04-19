"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { RECOGNITIONS, FEATURES, AI_TOOLS, MENTORS } from "@/lib/data";

/* ── Recognition Bar ──────────────────────────────────────── */
export function RecognitionBar() {
  const items = [...RECOGNITIONS, ...RECOGNITIONS];
  return (
    <div style={{ background: "var(--navy-900)", padding: "14px 0", overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="marquee-track">
        {items.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 32px", flexShrink: 0 }}>
            <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--cyan-400)", flexShrink: 0 }} />
            <span style={{ fontSize: "12.5px", fontWeight: 600, color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap", letterSpacing: "0.5px" }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Features ─────────────────────────────────────────────── */
const FEAT_GRADIENTS = [
  "linear-gradient(135deg,#0e1f3d,#1a3a6b)",
  "linear-gradient(135deg,#1d4ed8,#4f46e5)",
  "linear-gradient(135deg,#0891b2,#0d9488)",
  "linear-gradient(135deg,#7c3aed,#ec4899)",
  "linear-gradient(135deg,#059669,#0891b2)",
  "linear-gradient(135deg,#d97706,#dc2626)",
  "linear-gradient(135deg,#4f46e5,#7c3aed)",
  "linear-gradient(135deg,#0e1f3d,#2563eb)",
];

export function Features() {
  return (
    <section id="features" style={{ padding: "100px 0", background: "var(--white)", position: "relative", overflow: "hidden" }}>
      <div className="blob" style={{ width: "500px", height: "500px", background: "rgba(219,234,254,0.35)", top: "0", right: "-200px" }} />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-badge">Why CodingPro</div>
          <h2 style={{ fontSize: "clamp(30px,4vw,48px)", fontWeight: 800, marginBottom: "16px" }}>
            Why Our B.Tech Sets You{" "}
            <span className="gradient-text">Ahead</span>
          </h2>
          <p style={{ fontSize: "17px", color: "var(--text-secondary)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.8 }}>
            Every program engineered with one goal — to make you the most hirable, most capable engineer in the room.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: "22px" }}>
          {FEATURES.map((f, i) => (
            <div key={i} className="card" style={{ padding: "30px 26px" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: FEAT_GRADIENTS[i], display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", marginBottom: "18px", boxShadow: "0 6px 20px rgba(0,0,0,0.18)" }}>
                {f.icon}
              </div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "17px", fontWeight: 700, marginBottom: "10px" }}>{f.title}</h3>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Navy stats band */}
        <div style={{ marginTop: "64px", background: "var(--grad-primary)", borderRadius: "24px", padding: "48px 40px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", position: "relative", overflow: "hidden", boxShadow: "var(--shadow-2xl)" }}>
          <div className="blob" style={{ width: "400px", height: "400px", background: "rgba(99,102,241,0.2)", top: "-100px", right: "-50px", filter: "blur(80px)", opacity: 0.8 }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
          {[["500+","Students Enrolled"],["98%","Placement Rate"],["100+","Industry Partners"],["15+","States Covered"]].map(([val, lbl], i) => (
            <div key={i} style={{ textAlign: "center", padding: "10px", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none", position: "relative" }}>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "40px", fontWeight: 800, color: "#fff", letterSpacing: "-1.5px", lineHeight: 1 }}>{val}</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "1px", marginTop: "8px", fontWeight: 600 }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── AI Tools ─────────────────────────────────────────────── */
export function AITools() {
  const [active, setActive] = useState(0);
  const tool = AI_TOOLS[active];
  const toolImgs = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&q=80",
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&q=80",
    "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=700&q=80",
    "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=700&q=80",
  ];
  const tabColors = ["var(--grad-primary)","linear-gradient(135deg,#0891b2,#0d9488)","linear-gradient(135deg,#7c3aed,#ec4899)","linear-gradient(135deg,#059669,#0d9488)"];

  return (
    <section id="ai-tools" style={{ padding: "100px 0", background: "var(--off-white)", position: "relative", overflow: "hidden" }}>
      <div className="blob" style={{ width: "600px", height: "600px", background: "rgba(219,234,254,0.4)", bottom: "-200px", left: "-200px" }} />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <div className="section-badge">Our Tech Additions</div>
          <h2 style={{ fontSize: "clamp(28px,3.8vw,44px)", fontWeight: 800, marginBottom: "14px" }}>
            AI-Powered Learning <span className="gradient-text">Experience</span>
          </h2>
          <p style={{ fontSize: "17px", color: "var(--text-secondary)", maxWidth: "480px", margin: "0 auto", lineHeight: 1.8 }}>
            Four proprietary tools that give CodingPro students an unfair advantage — before they even graduate.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "44px", flexWrap: "wrap" }}>
          {AI_TOOLS.map((t, i) => (
            <button key={i} onClick={() => setActive(i)} style={{ padding: "11px 24px", borderRadius: "100px", background: i === active ? tabColors[i] : "var(--white)", color: i === active ? "#fff" : "var(--text-secondary)", fontSize: "14px", fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)", display: "flex", alignItems: "center", gap: "8px", boxShadow: i === active ? "var(--shadow-navy)" : "var(--shadow-sm)", border: i === active ? "none" : "1.5px solid var(--border)" }}>
              <span style={{ fontSize: "16px" }}>{t.icon}</span> {t.title}
            </button>
          ))}
        </div>

        {/* Main card */}
        <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: "28px", overflow: "hidden", boxShadow: "var(--shadow-xl)", maxWidth: "920px", margin: "0 auto" }}>
          <div style={{ height: "5px", background: tabColors[active] }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            {/* Left: image */}
            <div style={{ position: "relative", minHeight: "360px", overflow: "hidden" }}>
              <img key={active} src={toolImgs[active]} alt={tool.title} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0, animation: "fadeIn 0.4s ease" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(10,22,40,0.88) 0%,rgba(10,22,40,0.45) 100%)" }} />
              <div style={{ position: "absolute", inset: 0, padding: "36px 32px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "rgba(255,255,255,0.12)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", marginBottom: "18px" }}>{tool.icon}</div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "26px", fontWeight: 800, color: "#fff", marginBottom: "8px" }}>{tool.title}</h3>
                <p style={{ fontSize: "16px", fontWeight: 600, color: "rgba(255,255,255,0.75)", margin: 0 }}>{tool.headline}</p>
              </div>
            </div>
            {/* Right: bullets */}
            <div style={{ padding: "40px 36px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "16px" }}>
              {tool.points.map((pt, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "14px", padding: "14px 18px", background: "var(--off-white)", borderRadius: "14px", border: "1px solid var(--border)", transition: "all 0.2s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = "var(--navy-50)"; el.style.borderColor = "var(--navy-100)"; el.style.transform = "translateX(4px)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = "var(--off-white)"; el.style.borderColor = "var(--border)"; el.style.transform = ""; }}>
                  <div style={{ width: "24px", height: "24px", borderRadius: "50%", flexShrink: 0, background: tabColors[active], display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 800, color: "#fff", marginTop: "1px" }}>✓</div>
                  <span style={{ fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: 1.6 }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Mentors ──────────────────────────────────────────────── */
export function Mentors() {
  const [offset, setOffset] = useState(0);
  const maxOff = Math.max(0, MENTORS.length - 4);
  const bgImg = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=80";

  return (
    <section id="mentors" style={{ padding: "100px 0", background: "var(--white)", position: "relative" }}>
      <div className="container">
        {/* Navy banner */}
        <div style={{ background: "var(--grad-primary)", borderRadius: "28px", padding: "52px 52px 0", marginBottom: "44px", position: "relative", overflow: "hidden", boxShadow: "var(--shadow-2xl)" }}>
          <img src={bgImg} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.07 }} />
          <div className="blob" style={{ width: "400px", height: "400px", background: "rgba(99,102,241,0.25)", top: "-100px", right: "-50px", filter: "blur(80px)", opacity: 0.9 }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 1px 1px,rgba(255,255,255,0.05) 1px,transparent 0)", backgroundSize: "32px 32px" }} />

          <div style={{ position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", paddingBottom: "44px" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", borderRadius: "100px", padding: "6px 16px", fontSize: "11.5px", fontWeight: 700, color: "rgba(255,255,255,0.8)", marginBottom: "18px", letterSpacing: "0.5px", textTransform: "uppercase" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--cyan-400)" }} /> Expert Faculty
              </div>
              <h2 style={{ fontSize: "clamp(26px,3.5vw,42px)", fontWeight: 800, color: "#fff", marginBottom: "12px", maxWidth: "540px" }}>
                Our Expert Mentors Are Here To Help You Become Future Tech Leaders
              </h2>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.55)", maxWidth: "440px", lineHeight: 1.75 }}>
                Practitioners from IIT, IIM, ISRO, and top tech companies — real industry experience, not just theory.
              </p>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              {[{ fn: () => setOffset(o => Math.max(0,o-1)), Icon: ChevronLeft, can: offset > 0 }, { fn: () => setOffset(o => Math.min(maxOff,o+1)), Icon: ChevronRight, can: offset < maxOff }].map(({ fn, Icon, can }, i) => (
                <button key={i} onClick={fn} disabled={!can} style={{ width: "44px", height: "44px", borderRadius: "50%", border: `1.5px solid ${can ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.1)"}`, background: can ? "rgba(255,255,255,0.12)" : "transparent", color: can ? "#fff" : "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", cursor: can ? "pointer" : "default", transition: "all 0.2s" }}
                  onMouseEnter={e => { if (can) { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.22)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.5)"; } }}
                  onMouseLeave={e => { if (can) { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)"; } }}>
                  <Icon size={17} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cards */}
        <div style={{ overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${MENTORS.length}, calc((100% - 48px) / 4))`, gap: "16px", transform: `translateX(calc(-${offset} * (calc((100% - 48px) / 4) + 16px)))`, transition: "transform 0.45s cubic-bezier(0.4,0,0.2,1)" }}>
            {MENTORS.map((m, i) => (
              <div key={i} className="card" style={{ padding: "26px", flexShrink: 0 }}>
                <div style={{ width: "54px", height: "54px", borderRadius: "50%", background: m.color, border: "3px solid var(--navy-100)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontSize: "17px", fontWeight: 800, color: "var(--navy-800)", marginBottom: "16px", boxShadow: "var(--shadow-sm)" }}>{m.initials}</div>
                <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "15px", fontWeight: 700, marginBottom: "5px" }}>{m.name}</h4>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "12px", lineHeight: 1.45 }}>{m.role}</p>
                <span style={{ fontSize: "11px", color: "var(--navy-700)", fontWeight: 700, background: "var(--navy-50)", borderRadius: "100px", padding: "5px 12px", border: "1px solid var(--navy-100)", display: "inline-block" }}>{m.company}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
