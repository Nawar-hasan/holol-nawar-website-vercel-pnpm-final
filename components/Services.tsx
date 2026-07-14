"use client";

import { motion } from "framer-motion";
import {
  Blocks, BrainCircuit, Building2, CloudCog, Code2, Database, HeartPulse,
  LineChart, LockKeyhole, Network, Smartphone, Workflow
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  { icon: Workflow, n: "01", title: "أتمتة الأعمال", text: "تحويل العمليات الورقية والمتكررة إلى تدفقات عمل مترابطة، ذكية وقابلة للقياس." },
  { icon: Building2, n: "02", title: "ERP وCRM", text: "أنظمة مؤسسية توحّد المحاسبة والمبيعات والمخزون والموارد والعملاء في منصة واحدة." },
  { icon: HeartPulse, n: "03", title: "الحلول الطبية", text: "إدارة العيادات والمستشفيات، الملفات الطبية، المواعيد، الجلسات، الدفعات والتقارير." },
  { icon: Code2, n: "04", title: "منصات الويب", text: "مواقع ومنصات سريعة، تفاعلية، متعددة اللغات ومهيأة للتوسع ومحركات البحث." },
  { icon: Smartphone, n: "05", title: "تطبيقات الهاتف", text: "تطبيقات Android وiOS بتجارب استخدام مدروسة، إشعارات وربط كامل بالخدمات الخلفية." },
  { icon: BrainCircuit, n: "06", title: "الذكاء الاصطناعي", text: "مساعدات ذكية، تحليل وتنبؤ، معالجة مستندات، توصيات وأتمتة تعتمد على البيانات." },
  { icon: CloudCog, n: "07", title: "الحلول السحابية", text: "تصميم ونشر ومراقبة بنى سحابية مرنة، نسخ احتياطي وخطط استمرارية أعمال." },
  { icon: LockKeyhole, n: "08", title: "الأمن السيبراني", text: "تقييم المخاطر، حماية التطبيقات والخوادم، الصلاحيات، التشفير والمراقبة الأمنية." },
  { icon: Database, n: "09", title: "الأنظمة المحاسبية", text: "محاسبة دقيقة، فواتير، مراكز تكلفة، فروع متعددة وتقارير مالية وتنفيذية لحظية." },
  { icon: LineChart, n: "10", title: "ذكاء الأعمال", text: "لوحات مؤشرات وتقارير مرئية تساعد الإدارة على رؤية الأداء واتخاذ القرار بثقة." },
  { icon: Network, n: "11", title: "تكاملات API وIoT", text: "ربط الأنظمة والأجهزة وبوابات الدفع والخدمات الخارجية ضمن بنية موثوقة." },
  { icon: Blocks, n: "12", title: "برمجيات مخصصة", text: "حلول مصممة من الصفر حول طريقة عملك بدل إجبار أعمالك على نظام جاهز." },
];

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <SectionHeading
          label="ما الذي نبنيه؟"
          title="من فكرة واحدة إلى منظومة رقمية متكاملة"
          description="لا نقدّم قالبًا جاهزًا؛ نحلل احتياجك ونصمم بنية تقنية تخدم واقع العمل اليوم وتستوعب توسع الغد."
        />
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                className="service-card"
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (index % 4) * 0.07 }}
              >
                <span className="service-number">{service.n}</span>
                <div className="service-icon"><Icon size={25} /></div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <span className="card-line" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
