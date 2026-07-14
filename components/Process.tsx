"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const steps = [
  { n: "01", t: "نفهم", d: "جلسة اكتشاف لفهم الأعمال والمستخدمين والأهداف والتحديات." },
  { n: "02", t: "نحلل", d: "نمذجة العمليات والبيانات والصلاحيات والتكاملات والمخاطر." },
  { n: "03", t: "نصمم", d: "هندسة النظام وتجربة المستخدم وهوية الواجهات وخارطة التنفيذ." },
  { n: "04", t: "نطوّر", d: "تطوير مرحلي مع مراجعات واضحة واختبارات جودة وأمان وأداء." },
  { n: "05", t: "نطلق", d: "نشر وتشغيل وتدريب ومراقبة وتهيئة النظام لبيئة العمل الحقيقية." },
  { n: "06", t: "نوسّع", d: "دعم مستمر وقياس وتحسين وإضافة ميزات مع تطور المؤسسة." },
];

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <SectionHeading label="منهجية التنفيذ" title="رحلة واضحة من السؤال الأول إلى نظام يعمل" description="مراحل مدروسة تقلل المخاطر وتضمن وضوح الرؤية والجودة طوال المشروع." />
        <div className="process-line">
          {steps.map((s, index) => (
            <motion.article key={s.n} className="process-step" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .09 }}>
              <span className="step-dot"><i /></span>
              <span className="step-number">{s.n}</span>
              <h3>{s.t}</h3><p>{s.d}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
