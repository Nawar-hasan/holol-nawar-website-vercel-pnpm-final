"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Play, ShieldCheck, Sparkles } from "lucide-react";

const TechScene = dynamic(() => import("./TechScene"), { ssr: false });

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const } }),
};

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow glow-one" aria-hidden="true" />
      <div className="hero-glow glow-two" aria-hidden="true" />
      <div className="hero-scene" aria-hidden="true"><TechScene /></div>

      <div className="container hero-layout">
        <div className="hero-copy">
          <motion.div variants={rise} initial="hidden" animate="show" custom={0.08} className="eyebrow">
            <Sparkles size={16} /> هندسة رقمية للمؤسسات الطموحة
          </motion.div>
          <motion.div variants={rise} initial="hidden" animate="show" custom={0.15} className="hero-brand-lockup">
            <Image src="/logo.png" alt="شعار حلول نوار" width={118} height={118} priority />
            <div><span>HOLOL NAWAR</span><small>حلول نوار التقنية والبرمجية</small></div>
          </motion.div>
          <motion.p variants={rise} initial="hidden" animate="show" custom={0.22} className="hero-kicker">في البدء كانت الكلمة</motion.p>
          <motion.h1 variants={rise} initial="hidden" animate="show" custom={0.28}>
            ومنها نصنع <span className="gold-text">أنظمة رقمية</span><br />تغيّر طريقة عملك.
          </motion.h1>
          <motion.p variants={rise} initial="hidden" animate="show" custom={0.36} className="hero-description">
            نبني منصات مؤسسية، أنظمة ERP وCRM، حلول أتمتة وذكاء اصطناعي، تطبيقات ومواقع عالية الأداء، وبنى سحابية آمنة تنمو مع نمو أعمالك.
          </motion.p>
          <motion.div variants={rise} initial="hidden" animate="show" custom={0.44} className="hero-actions">
            <a className="button primary" href="#contact">حوّل فكرتك إلى نظام <ArrowLeft size={19} /></a>
            <a className="button ghost" href="#projects"><Play size={17} fill="currentColor" /> شاهد ما نصنعه</a>
          </motion.div>
          <motion.div variants={rise} initial="hidden" animate="show" custom={0.52} className="trust-row">
            <span><ShieldCheck size={17} /> أمان منذ التصميم</span>
            <span>Next.js</span><i />
            <span>Three.js</span><i />
            <span>Cloud + AI</span>
          </motion.div>
        </div>

        <div className="hero-visual-copy" aria-hidden="true">
          <div className="floating-chip chip-a"><b>24/7</b><span>أنظمة تعمل بثبات</span></div>
          <div className="floating-chip chip-b"><span className="pulse-dot" /> LIVE DATA</div>
          <div className="floating-chip chip-c"><b>∞</b><span>قابلية توسع</span></div>
        </div>
      </div>

      <div className="container metrics-bar">
        <div><strong>360°</strong><span>حلول متكاملة</span></div>
        <div><strong>01</strong><span>شريك تقني واحد</span></div>
        <div><strong>∞</strong><span>مساحة للنمو</span></div>
        <div><strong>24/7</strong><span>استمرارية ومراقبة</span></div>
      </div>
    </section>
  );
}
