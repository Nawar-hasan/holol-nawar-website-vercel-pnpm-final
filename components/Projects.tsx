"use client";

import { motion } from "framer-motion";
import { ArrowUpLeft, BarChart3, Fuel, HeartPulse } from "lucide-react";
import SectionHeading from "./SectionHeading";

const projects = [
  { type: "منصة مؤسسية", title: "نظام إدارة وتشغيل متعدد الفروع", desc: "محاسبة، مخزون، مبيعات، موظفون وصلاحيات مع لوحات متابعة تنفيذية.", icon: BarChart3, tags: ["ERP", "Analytics", "Cloud"], className: "project-gold" },
  { type: "حل طبي", title: "إدارة عيادة رقمية متكاملة", desc: "ملفات مرضى، جلسات، خطط علاج، صور، دفعات ومواعيد ضمن تجربة واحدة.", icon: HeartPulse, tags: ["Healthcare", "CRM", "Automation"], className: "project-dark" },
  { type: "IoT + Data", title: "مراقبة وتشغيل محطات الوقود", desc: "ربط المتحكمات والخزانات والمضخات ولوحات المتابعة ضمن منصة مركزية آمنة.", icon: Fuel, tags: ["IoT", "API", "Realtime"], className: "project-bronze" },
];

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="projects-head">
          <SectionHeading label="نماذج قدراتنا" title="حين تتحول التعقيدات إلى واجهة بسيطة" description="نماذج لقطاعات وحلول نستطيع بناؤها وتخصيصها بالكامل وفق احتياج كل مشروع." />
          <a href="#contact" className="text-link">ناقش مشروعًا مشابهًا <ArrowUpLeft size={18}/></a>
        </div>
        <div className="projects-grid">
          {projects.map((p, index) => {
            const Icon = p.icon;
            return (
              <motion.article key={p.title} className={`project-card ${p.className}`} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .12 }}>
                <div className="project-top"><span>{p.type}</span><ArrowUpLeft size={22}/></div>
                <div className="mock-window">
                  <div className="mock-bar"><i/><i/><i/></div>
                  <div className="mock-content">
                    <div className="mock-sidebar"><b/><b/><b/><b/></div>
                    <div className="mock-main"><div className="mock-kpis"><b/><b/><b/></div><div className="mock-chart"><span/><span/><span/><span/><span/></div></div>
                    <Icon className="mock-icon" size={44}/>
                  </div>
                </div>
                <h3>{p.title}</h3><p>{p.desc}</p>
                <div className="project-tags">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
