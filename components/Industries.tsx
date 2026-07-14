"use client";

import { motion } from "framer-motion";
import { Building, Factory, Fuel, GraduationCap, Hospital, Hotel, Landmark, PackageSearch, ShoppingBag, Truck } from "lucide-react";
import SectionHeading from "./SectionHeading";

const industries = [
  [Hospital, "العيادات والمستشفيات"], [Factory, "المصانع والإنتاج"], [ShoppingBag, "التجارة والمتاجر"],
  [PackageSearch, "التوزيع والمستودعات"], [Fuel, "محطات الوقود"], [GraduationCap, "التعليم والتدريب"],
  [Truck, "النقل واللوجستيات"], [Hotel, "الفنادق والضيافة"], [Landmark, "المؤسسات والجهات"], [Building, "الشركات متعددة الفروع"],
];

export default function Industries() {
  return (
    <section className="section industries" id="industries">
      <div className="container">
        <SectionHeading align="center" label="قطاعات نفهمها" title="حلول تُبنى حول طبيعة كل قطاع" description="نبدأ من تفاصيل التشغيل اليومية لنقدم نظامًا يتحدث لغة مؤسستك ويحل مشكلاتها الفعلية." />
        <div className="industries-grid">
          {industries.map(([Icon, label], index) => (
            <motion.div className="industry-pill" key={label as string} initial={{ opacity: 0, scale: .94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * .04 }}>
              <Icon size={22} /><span>{label as string}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
