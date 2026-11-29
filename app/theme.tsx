"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "./language";

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  const { language } = useLanguage();
  useEffect(() => {
    try { setDark(localStorage.getItem("portfolio-theme") === "dark"); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  const label = language === "en" ? "Night mode" : "Modalità notturna";
  return <>
    <button className="theme-toggle" aria-label={label} title={label} aria-pressed={dark}
      onClick={() => {
        const next = !dark;
        setDark(next);
        try { localStorage.setItem("portfolio-theme", next ? "dark" : "light"); } catch {}
      }}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></> : <path d="M20.7 13A9 9 0 0 1 11 3.3 9 9 0 1 0 20.7 13Z"/>}
      </svg>
    </button>
    {children}
  </>;
}
