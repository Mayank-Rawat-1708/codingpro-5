"use client";
// ============================================================
// AuthContext
// Lightweight client-side auth state. In production, replace
// the mock logic with real API calls to your backend.
// Provides: user, login(), register(), logout(), isLoading
// ============================================================
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id:      string;
  name:    string;
  email:   string;
  phone?:  string;
  program?: string;
  avatar:  string; // initials-based
}

interface AuthContextValue {
  user:        User | null;
  isLoading:   boolean;
  login:       (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register:    (data: RegisterData) => Promise<{ ok: boolean; error?: string }>;
  logout:      () => void;
}

interface RegisterData {
  name:     string;
  email:    string;
  phone:    string;
  password: string;
  program?: string;
}

// ── Mock user storage (localStorage in browser) ─────────────
const STORAGE_KEY = "cp_user";

function getInitials(name: string) {
  return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
}

// ── Context ──────────────────────────────────────────────────
const AuthContext = createContext<AuthContextValue>({
  user: null, isLoading: true,
  login: async () => ({ ok: false }),
  register: async () => ({ ok: false }),
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user,      setUser]      = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Rehydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch { /* ignore */ }
    setIsLoading(false);
  }, []);

  // ── login ──────────────────────────────────────────────────
  // Replace with: const res = await fetch('/api/auth/login', ...)
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise(r => setTimeout(r, 900));

    // Mock validation: password must be 6+ chars
    if (!email.includes("@")) {
      setIsLoading(false);
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (password.length < 6) {
      setIsLoading(false);
      return { ok: false, error: "Incorrect email or password." };
    }

    // Build mock user from email
    const name    = email.split("@")[0].replace(/[._]/g, " ")
      .replace(/\b\w/g, c => c.toUpperCase());
    const newUser: User = {
      id:     Math.random().toString(36).slice(2),
      name,
      email,
      avatar: getInitials(name),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
    setIsLoading(false);
    return { ok: true };
  };

  // ── register ────────────────────────────────────────────────
  // Replace with: const res = await fetch('/api/auth/register', ...)
  const register = async (data: RegisterData) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1100));

    if (!data.email.includes("@")) {
      setIsLoading(false);
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (data.password.length < 6) {
      setIsLoading(false);
      return { ok: false, error: "Password must be at least 6 characters." };
    }
    if (data.phone.replace(/\D/g, "").length < 10) {
      setIsLoading(false);
      return { ok: false, error: "Please enter a valid 10-digit phone number." };
    }

    const newUser: User = {
      id:      Math.random().toString(36).slice(2),
      name:    data.name,
      email:   data.email,
      phone:   data.phone,
      program: data.program,
      avatar:  getInitials(data.name),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
    setIsLoading(false);
    return { ok: true };
  };

  // ── logout ──────────────────────────────────────────────────
  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook ─────────────────────────────────────────────────────
export function useAuth() {
  return useContext(AuthContext);
}
