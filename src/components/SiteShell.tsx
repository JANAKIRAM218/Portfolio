"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { portfolio, socialLinks } from "@/lib/portfolio-data";

const navigation = [
  ["about", "About"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["projects", "Projects"],
  ["proof-of-work", "Proof of Work"],
];

function SocialGlyph({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    width: 24,
    height: 24,
    fill: "currentColor",
    "aria-hidden": true as const,
  };

  if (name === "github") {
    return <svg {...common}><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.31-3.76-1.31-.51-1.29-1.24-1.64-1.24-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.55.23 2.69.11 2.98.72.78 1.16 1.78 1.16 3 0 4.28-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
  }
  if (name === "linkedin") {
    return <svg {...common}><path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3ZM6.5 7.65a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.86c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.26-1.87 2.57V19h-3V9h2.88v1.37h.04A3.16 3.16 0 0 1 15.27 8.8C18.31 8.8 19 10.8 19 13.4Z" /></svg>;
  }
  if (name === "codepen") {
    return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m12 2 9 6v8l-9 6-9-6V8l9-6Z" /><path d="m3 8 9 6 9-6M3 16l9-6 9 6M12 14v8M12 2v4" /></svg>;
  }
  if (name === "instagram") {
    return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" /></svg>;
  }
  return <svg {...common}><path d="M12 2a10 10 0 1 0 0 20h8a2 2 0 0 0 2-2v-8A10 10 0 0 0 12 2Zm4.7 14.5h-1.8v-1.1h-.03a3 3 0 0 1-2.7 1.35c-2.9 0-4.4-2.1-4.4-4.65 0-2.6 1.53-4.55 4.35-4.55 1.12 0 2.2.46 2.75 1.36h.03V7.5h1.8v9Zm-4.2-1.25c1.83 0 2.55-1.5 2.55-3.08 0-1.5-.72-3.08-2.55-3.08s-2.55 1.5-2.55 3.08.72 3.08 2.55 3.08Z" /></svg>;
}

export function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z" clipRule="evenodd" />
    </svg>
  );
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: [0.05, 0.2, 0.4] },
    );

    navigation.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (reduceMotion) return;
    let frame = 0;
    const moveSpotlight = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
        document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
      });
    };
    window.addEventListener("pointermove", moveSpotlight, { passive: true });
    return () => {
      window.removeEventListener("pointermove", moveSpotlight);
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  const path = (id: string) => pathname === "/" ? `#${id}` : `/#${id}`;

  return (
    <div className="site-shell">
      <div className="spotlight" aria-hidden="true" />
      <div className="site-container">
        <a className="skip-link" href="#content">Skip to content</a>
        <div className="site-layout">
          <header className="sidebar">
            <div className="sidebar-top">
              <h1 className="site-name"><Link href="/">{portfolio.name}</Link></h1>
              <h2 className="site-role">{portfolio.role}</h2>
              <p className="site-introduction">{portfolio.introduction}</p>
              <nav className="section-nav" aria-label="In-page jump links">
                <ul>
                  {navigation.map(([id, label]) => (
                    <li key={id}>
                      <a className={`nav-link${pathname === "/" && activeSection === id ? " active" : ""}`} href={path(id)} aria-current={pathname === "/" && activeSection === id ? "location" : undefined}>
                        <span className="nav-indicator" />
                        <span className="nav-text">{label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <ul className="social-list" aria-label="Social media">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer noopener" aria-label={`${social.label} (opens in a new tab)`} title={social.label}>
                    <span className="visually-hidden">{social.label}</span>
                    <SocialGlyph name={social.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </header>
          <motion.main
            id="content"
            className="main-content"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
          >
            {children}
          </motion.main>
        </div>
      </div>
    </div>
  );
}
