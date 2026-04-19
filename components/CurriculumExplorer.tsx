"use client";
// ============================================================
// CurriculumExplorer (white theme)
// Program tabs → Spec sidebar → Year tabs → Semester content
// ============================================================
import { useState } from "react";
import { ChevronRight, BookOpen, Award } from "lucide-react";
import { CURRICULUM, type Spec, type Year } from "@/lib/data";

type ProgKey = "btech" | "bca" | "emba";

const PROG_TABS = [
  { key: "btech" as ProgKey, label: "B.Tech",        sub: "4 Yrs · 8 Specs" },
  { key: "bca"   as ProgKey, label: "BCA",           sub: "3 Yrs · 3 Specs" },
  { key: "emba"  as ProgKey, label: "Executive MBA", sub: "1 Yr · 2 Tracks"  },
];

const YEAR_LABELS: Record<ProgKey, string[]> = {
  btech: ["Year 1", "Year 2", "Year 3", "Year 4"],
  bca:   ["Year 1", "Year 2", "Year 3"],
  emba:  ["Semester 1", "Semester 2"],
};

function SemCard({ sem }: { sem: { title: string; subjects: string[] } }) {
  return (
    <div style={{ background: "var(--gray-50)", border: "1px solid var(--border)",
      borderRadius: "12px", padding: "20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
        <span style={{ width: "6px", height: "6px", borderRadius: "50%",
          background: "var(--navy-700)", flexShrink: 0 }} />
        <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1px",
          textTransform: "uppercase", color: "var(--navy-700)" }}>
          {sem.title}
        </span>
      </div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0,
        display: "flex", flexDirection: "column", gap: "8px" }}>
        {sem.subjects.map((s, i) => (
          <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px",
            fontSize: "13.5px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
            <span style={{ width: "4px", height: "4px", borderRadius: "50%",
              background: "var(--gray-300)", marginTop: "7px", flexShrink: 0 }} />
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

function YearPanel({ year }: { year: Year }) {
  return (
    <div style={{ animation: "slideIn 0.28s ease" }}>
      <div style={{ marginBottom: "22px" }}>
        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "22px",
          fontWeight: 700, marginBottom: "7px" }}>
          {year.title}
        </h3>
        <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0 }}>
          {year.tagline}
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "20px" }}>
        {year.semesters.map((s, i) => <SemCard key={i} sem={s} />)}
      </div>

      {year.outcomes.length > 0 && (
        <div style={{ background: "var(--navy-50)", border: "1px solid var(--navy-100)",
          borderRadius: "12px", padding: "18px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <Award size={14} style={{ color: "var(--blue-500)" }} />
            <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1px",
              textTransform: "uppercase", color: "var(--navy-700)" }}>
              Year Outcomes
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {year.outcomes.map((o, i) => (
              <span key={i} style={{
                background: "var(--white)", border: "1px solid var(--blue-200)",
                borderRadius: "100px", padding: "5px 14px",
                fontSize: "12.5px", color: "var(--blue-700)", fontWeight: 500,
              }}>
                {o}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SpecSidebar({ specs, activeId, onSelect }: {
  specs: Spec[]; activeId: string | null; onSelect: (id: string) => void;
}) {
  return (
    <div style={{ padding: "14px 0" }}>
      <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.5px",
        textTransform: "uppercase", color: "var(--text-muted)",
        padding: "0 18px 10px" }}>
        Specializations
      </p>
      {specs.map(spec => {
        const active = activeId === spec.id;
        return (
          <button key={spec.id} onClick={() => onSelect(spec.id)}
            className={`spec-item${active ? " active" : ""}`}
            style={{
              display: "flex", alignItems: "center", gap: "10px",
              width: "100%", padding: "11px 18px",
              background: active ? "var(--blue-50)" : "transparent",
              border: "none", borderLeft: `3px solid ${active ? "var(--blue-600)" : "transparent"}`,
              cursor: "pointer", fontSize: "13.5px",
              color: active ? "var(--blue-600)" : "var(--text-secondary)",
              fontFamily: "var(--font-body)", textAlign: "left", lineHeight: 1.4,
            }}>
            <span style={{ fontSize: "16px", flexShrink: 0 }}>{spec.icon}</span>
            <span style={{ flex: 1 }}>{spec.label}</span>
            {active && <ChevronRight size={13} style={{ flexShrink: 0 }} />}
          </button>
        );
      })}
    </div>
  );
}

function EmptyState({ specs, onSelect }: { specs: Spec[]; onSelect: (id: string) => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", height: "360px", gap: "16px", textAlign: "center", padding: "20px" }}>
      <div style={{ width: "56px", height: "56px", borderRadius: "50%",
        background: "var(--gray-100)", display: "flex", alignItems: "center",
        justifyContent: "center" }}>
        <BookOpen size={24} style={{ color: "var(--gray-300)" }} />
      </div>
      <div>
        <p style={{ fontSize: "16px", fontWeight: 500, color: "var(--text-primary)",
          marginBottom: "6px" }}>
          Select a specialization
        </p>
        <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>
          to explore the full semester-by-semester curriculum
        </p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
        {specs.slice(0, 4).map(s => (
          <button key={s.id} onClick={() => onSelect(s.id)} style={{
            background: "var(--white)", border: "1.5px solid var(--border-2)",
            borderRadius: "8px", padding: "8px 16px", fontSize: "13px",
            color: "var(--text-secondary)", cursor: "pointer",
            fontFamily: "var(--font-body)", transition: "all 0.18s",
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--blue-500)"; (e.currentTarget as HTMLElement).style.color = "var(--blue-600)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)"; (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; }}>
            {s.icon} {s.short}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CurriculumExplorer() {
  const [prog,   setProg]   = useState<ProgKey>("btech");
  const [spec,   setSpec]   = useState<string | null>(null);
  const [year,   setYear]   = useState(0);

  const program  = CURRICULUM[prog];
  const specs    = program.specs;
  const activeSpec = specs.find(s => s.id === spec) ?? null;
  const years      = activeSpec?.years ?? [];
  const yearLabels = YEAR_LABELS[prog];

  const switchProg = (k: ProgKey) => { setProg(k); setSpec(null); setYear(0); };
  const selectSpec = (id: string) => { setSpec(id); setYear(0); };

  return (
    <section id="curriculum" style={{ padding: "90px 0", background: "var(--gray-50)" }}>
      <div className="container">
        <div style={{ marginBottom: "44px" }}>
          <div className="section-badge">Curriculum Explorer</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, marginBottom: "14px" }}>
            See What You'll Learn
          </h2>
          <p style={{ fontSize: "16px", color: "var(--text-secondary)", maxWidth: "520px", lineHeight: 1.75 }}>
            Pick your program and specialization — explore the full semester-by-semester
            coursework and year outcomes.
          </p>
        </div>

        <div style={{
          background:   "var(--white)",
          border:       "1px solid var(--border)",
          borderRadius: "22px",
          overflow:     "hidden",
          boxShadow:    "var(--shadow-md)",
        }}>
          {/* Program tabs header */}
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: "12px", background: "var(--gray-50)" }}>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {PROG_TABS.map(({ key, label, sub }) => {
                const active = prog === key;
                return (
                  <button key={key} onClick={() => switchProg(key)} style={{
                    padding: "10px 20px", borderRadius: "10px",
                    border: `1.5px solid ${active ? "var(--navy-700)" : "var(--border-2)"}`,
                    background: active ? "var(--navy-800)" : "var(--white)",
                    color: active ? "#fff" : "var(--text-secondary)",
                    fontSize: "14px", fontWeight: 500, cursor: "pointer",
                    fontFamily: "var(--font-body)", transition: "all 0.2s",
                    display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "2px",
                    boxShadow: active ? "var(--shadow-navy)" : "var(--shadow-sm)",
                  }}>
                    <span style={{ fontWeight: 600 }}>{label}</span>
                    <span style={{ fontSize: "10px", opacity: 0.7, fontWeight: 400 }}>{sub}</span>
                  </button>
                );
              })}
            </div>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
              {activeSpec
                ? `${activeSpec.label} · ${years.length} years · ${years.reduce((a, y) => a + y.semesters.length, 0)} semesters`
                : "← Select a specialization to begin"}
            </span>
          </div>

          {/* Body: sidebar + content */}
          <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", minHeight: "520px" }}>
            {/* Spec sidebar */}
            <div style={{ borderRight: "1px solid var(--border)", overflowY: "auto" }}>
              <SpecSidebar specs={specs} activeId={spec} onSelect={selectSpec} />
            </div>

            {/* Year + content */}
            <div style={{ padding: "28px 32px", overflowY: "auto" }}>
              {!activeSpec ? (
                <EmptyState specs={specs} onSelect={selectSpec} />
              ) : (
                <>
                  {/* Year tabs */}
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "28px" }}>
                    {yearLabels.slice(0, years.length).map((lbl, i) => (
                      <button key={i} onClick={() => setYear(i)}
                        className={`year-tab${i === year ? " active" : ""}`}
                        style={{
                          padding: "9px 18px", borderRadius: "9px",
                          border: `1.5px solid ${i === year ? "var(--navy-700)" : "var(--border-2)"}`,
                          background: i === year ? "var(--navy-800)" : "var(--white)",
                          color: i === year ? "#fff" : "var(--text-secondary)",
                          fontSize: "13px", fontWeight: 500, cursor: "pointer",
                          fontFamily: "var(--font-body)",
                          display: "flex", alignItems: "center", gap: "8px",
                          boxShadow: i === year ? "var(--shadow-blue)" : "var(--shadow-sm)",
                        }}
                        onMouseEnter={e => { if (i !== year) { (e.currentTarget as HTMLElement).style.borderColor = "var(--blue-300)"; (e.currentTarget as HTMLElement).style.color = "var(--blue-600)"; } }}
                        onMouseLeave={e => { if (i !== year) { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)"; (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; } }}>
                        <span style={{
                          width: "20px", height: "20px", borderRadius: "50%",
                          background: i === year ? "rgba(255,255,255,0.25)" : "var(--gray-100)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: "10px", fontWeight: 700, flexShrink: 0,
                          color: i === year ? "#fff" : "var(--text-muted)",
                        }}>
                          {i + 1}
                        </span>
                        {lbl}
                      </button>
                    ))}
                  </div>
                  {years[year] && <YearPanel year={years[year]} />}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 860px) {
          #curriculum .container > div:last-child > div:last-child > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          #curriculum { padding: 50px 0 !important; }
          .year-panel-sems { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
