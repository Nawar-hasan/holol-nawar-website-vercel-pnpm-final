"use client";

import Image from "next/image";
import { Menu, X, ArrowUpLeft } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["الرئيسية", "#home"],
  ["الخدمات", "#services"],
  ["القطاعات", "#industries"],
  ["آلية العمل", "#process"],
  ["مشاريعنا", "#projects"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav-wrap ${scrolled ? "nav-scrolled" : ""}`}>
      <nav className="container nav-bar" aria-label="التنقل الرئيسي">
        <a href="#home" className="brand" aria-label="حلول نوار - الرئيسية">
          <span className="brand-logo"><Image src="/logo.png" alt="شعار حلول نوار" width={54} height={54} priority /></span>
          <span className="brand-copy"><strong>HOLOL NAWAR</strong><small>حلول تقنية تصنع الفرق</small></span>
        </a>

        <div className="desktop-links">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </div>

        <a href="#contact" className="nav-cta">ابدأ مشروعك <ArrowUpLeft size={17} /></a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="فتح القائمة">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a href="#contact" onClick={() => setOpen(false)}>ابدأ مشروعك</a>
      </div>
    </header>
  );
}
