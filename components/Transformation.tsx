"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";

const orbitItems = ["ERP", "AI", "CRM", "CLOUD", "API", "DATA"];
const points = [
  "تحليل عميق للعمليات والبيانات قبل كتابة أول سطر برمجي",
  "بنية معيارية تسمح بإضافة وحدات وفروع ومستخدمين مستقبلًا",
  "واجهات واضحة وصلاحيات دقيقة وتقارير تنفيذية لحظية",
  "أمان، نسخ احتياطي، مراقبة وتوثيق ضمن دورة حياة المشروع",
];

export default function Transformation() {
  return (
    <section className="section transformation">
      <div className="container transformation-grid">
        <div className="orbit-stage" aria-hidden="true">
          <div className="orbit-glow" />
          <motion.div className="orbit-ring ring-1" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }} />
          <motion.div className="orbit-ring ring-2" animate={{ rotate: -360 }} transition={{ duration: 32, repeat: Infinity, ease: "linear" }} />
          <div className="orbit-core"><span>HN</span><small>DIGITAL CORE</small></div>
          {orbitItems.map((item, i) => <span key={item} className={`orbit-node node-${i + 1}`}>{item}</span>)}
          <div className="code-panel">
            <span><i className="dot red"/><i className="dot amber"/><i className="dot green"/></span>
            <code>build.solution(&#123;<br/> &nbsp;secure: true,<br/> &nbsp;scalable: true,<br/> &nbsp;human: first<br/>&#125;);</code>
          </div>
        </div>

        <div>
          <SectionHeading
            label="التحول الرقمي الحقيقي"
            title="ليست تقنية تُضاف إلى العمل؛ بل طريقة أفضل لإدارته"
            description="نربط الأشخاص والعمليات والبيانات في نظام واحد، لتصبح المعلومة متاحة في وقتها ويصبح القرار أسرع وأكثر دقة."
          />
          <div className="feature-list">
            {points.map((point, i) => (
              <motion.div key={point} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <CheckCircle2 size={21} /><span>{point}</span>
              </motion.div>
            ))}
          </div>
          <div className="architecture-strip">
            <span>DISCOVER</span><i/><span>DESIGN</span><i/><span>BUILD</span><i/><span>SCALE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
