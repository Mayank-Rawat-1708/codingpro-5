"use client";
import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, LogOut, User, BookOpen } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [authMode,  setAuthMode]  = useState<"login"|"register"|null>(null);
  const [dropOpen,  setDropOpen]  = useState(false);
  const [userDrop,  setUserDrop]  = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropOpen(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserDrop(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  useEffect(() => { document.body.style.overflow = menuOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false); setDropOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // map nav link labels → section ids
  const navLinks = [
    { label: "AI Campus",        id: "ai-tools"    },
    { label: "Curriculum",       id: "curriculum"  },
    { label: "Mentors",          id: "mentors"     },
    { label: "For Universities", id: "about"       },
  ];

  const programs = [
    { label: "B.Tech Program",    id: "programs"   },
    { label: "BCA Program",       id: "programs"   },
    { label: "Executive MBA",     id: "programs"   },
  ];

  return (
    <>
      <nav style={{
        position: "sticky", top: 0, zIndex: 900,
        background: scrolled ? "rgba(255,255,255,0.98)" : "rgba(255,255,255,0.94)",
        backdropFilter: "blur(14px)",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        boxShadow: scrolled ? "0 1px 20px rgba(10,22,40,0.07)" : "none",
      }}>
        <div className="container" style={{ height: "66px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>

          {/* Logo */}
          <button onClick={() => scrollTo("hero")} style={{ fontFamily: "var(--font-heading)", fontSize: "22px", fontWeight: 800, letterSpacing: "-0.5px", color: "var(--text-primary)", background: "none", border: "none", cursor: "pointer", flexShrink: 0, padding: 0 }}>
            Coding<span style={{ color: "var(--navy-700)" }}>Pro</span>
          </button>

          {/* Desktop links */}
          <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: "2px", flex: 1, justifyContent: "center" }}>

            {/* Programs dropdown */}
            <div ref={dropRef} style={{ position: "relative" }}>
              <button onClick={() => setDropOpen(o => !o)} style={{ display: "flex", alignItems: "center", gap: "5px", padding: "8px 14px", borderRadius: "8px", border: "none", background: dropOpen ? "var(--gray-100)" : "transparent", fontSize: "14px", fontWeight: 500, color: "var(--text-secondary)", cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.15s" }}>
                Programs <ChevronDown size={13} style={{ transform: dropOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
              </button>
              {dropOpen && (
                <div style={{ position: "absolute", top: "calc(100% + 8px)", left: 0, background: "var(--white)", border: "1px solid var(--border)", borderRadius: "14px", padding: "8px", minWidth: "200px", boxShadow: "0 8px 32px rgba(10,22,40,0.12)", zIndex: 10, animation: "fadeUp 0.18s ease" }}>
                  {programs.map(p => (
                    <button key={p.label} onClick={() => scrollTo(p.id)} style={{ display: "block", width: "100%", padding: "10px 14px", borderRadius: "8px", fontSize: "14px", color: "var(--text-secondary)", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-body)", textAlign: "left", transition: "all 0.15s" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--navy-50)"; (e.currentTarget as HTMLElement).style.color = "var(--navy-800)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; }}>
                      {p.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map(l => (
              <button key={l.label} onClick={() => scrollTo(l.id)} style={{ padding: "8px 14px", borderRadius: "8px", fontSize: "14px", fontWeight: 500, color: "var(--text-secondary)", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.15s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--gray-100)"; (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; }}>
                {l.label}
              </button>
            ))}
          </div>

          {/* Auth / User */}
          <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
            {!user ? (
              <>
                <button onClick={() => setAuthMode("login")} style={{ padding: "9px 18px", borderRadius: "9px", border: "1.5px solid var(--border-2)", background: "transparent", color: "var(--text-secondary)", fontSize: "14px", fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.18s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--navy-600)"; (e.currentTarget as HTMLElement).style.color = "var(--navy-800)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)"; (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; }}>
                  Log In
                </button>
                <button onClick={() => setAuthMode("register")} className="btn-primary" style={{ padding: "9px 22px", fontSize: "14px" }}>
                  Register
                </button>
              </>
            ) : (
              <div ref={userRef} style={{ position: "relative" }}>
                <button onClick={() => setUserDrop(o => !o)} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "7px 14px 7px 7px", background: userDrop ? "var(--gray-100)" : "transparent", border: "1.5px solid var(--border)", borderRadius: "100px", cursor: "pointer", transition: "all 0.18s" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "var(--navy-800)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontSize: "12px", fontWeight: 700, flexShrink: 0 }}>{user.avatar}</div>
                  <span style={{ fontSize: "14px", fontWeight: 500, maxWidth: "120px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name.split(" ")[0]}</span>
                  <ChevronDown size={13} style={{ color: "var(--gray-400)", transform: userDrop ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                </button>
                {userDrop && (
                  <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: "var(--white)", border: "1px solid var(--border)", borderRadius: "14px", padding: "8px", minWidth: "200px", boxShadow: "0 8px 32px rgba(10,22,40,0.12)", zIndex: 10, animation: "fadeUp 0.18s ease" }}>
                    <div style={{ padding: "12px 14px 10px", borderBottom: "1px solid var(--border)" }}>
                      <div style={{ fontWeight: 600, fontSize: "14px" }}>{user.name}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{user.email}</div>
                    </div>
                    {[{ icon: User, label: "My Profile" }, { icon: BookOpen, label: "My Courses" }].map(({ icon: Icon, label }) => (
                      <button key={label} onClick={() => { setUserDrop(false); if (label === "My Courses") scrollTo("curriculum"); }} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "10px 14px", borderRadius: "8px", border: "none", background: "transparent", fontSize: "14px", color: "var(--text-secondary)", cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.15s" }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--gray-50)"; (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; }}>
                        <Icon size={15} /> {label}
                      </button>
                    ))}
                    <div style={{ borderTop: "1px solid var(--border)", marginTop: "4px", paddingTop: "4px" }}>
                      <button onClick={() => { logout(); setUserDrop(false); }} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "10px 14px", borderRadius: "8px", border: "none", background: "transparent", fontSize: "14px", color: "#dc2626", cursor: "pointer", fontFamily: "var(--font-body)", transition: "background 0.15s" }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#fef2f2"}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
                        <LogOut size={15} /> Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Hamburger */}
          <button className="nav-mobile-btn" onClick={() => setMenuOpen(o => !o)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "var(--text-secondary)", padding: "4px" }}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{ position: "fixed", inset: "66px 0 0 0", background: "var(--white)", zIndex: 899, padding: "24px 24px 32px", overflowY: "auto", animation: "fadeUp 0.22s ease", borderTop: "1px solid var(--border)" }}>
          {[{ label: "Programs", id: "programs" }, { label: "AI Campus", id: "ai-tools" }, { label: "Curriculum", id: "curriculum" }, { label: "Mentors", id: "mentors" }].map(l => (
            <button key={l.label} onClick={() => scrollTo(l.id)} style={{ display: "block", width: "100%", padding: "16px 0", fontSize: "18px", fontWeight: 600, color: "var(--text-primary)", background: "none", border: "none", borderBottom: "1px solid var(--border)", cursor: "pointer", fontFamily: "var(--font-heading)", textAlign: "left" }}>{l.label}</button>
          ))}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "24px" }}>
            {user ? (
              <button onClick={() => { logout(); setMenuOpen(false); }} className="btn-secondary" style={{ width: "100%", padding: "13px", color: "#dc2626", borderColor: "#fecaca" }}>
                <LogOut size={15} /> Log Out
              </button>
            ) : (
              <>
                <button onClick={() => { setMenuOpen(false); setAuthMode("login"); }} className="btn-secondary" style={{ width: "100%", padding: "13px" }}>Log In</button>
                <button onClick={() => { setMenuOpen(false); setAuthMode("register"); }} className="btn-primary" style={{ width: "100%", padding: "13px" }}>Create Account</button>
              </>
            )}
          </div>
        </div>
      )}

      {authMode && <AuthModal mode={authMode} onClose={() => setAuthMode(null)} onSwitch={setAuthMode} />}
      <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </>
  );
}
