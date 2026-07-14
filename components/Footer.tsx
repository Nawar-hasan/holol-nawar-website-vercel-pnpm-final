import Image from "next/image";
import { ArrowUp, BriefcaseBusiness, Camera, Video } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Image src="/logo.png" alt="حلول نوار" width={82} height={82} />
          <div><strong>HOLOL NAWAR</strong><span>حلول نوار التقنية والبرمجية</span><p>في البدء كانت الكلمة</p></div>
        </div>
        <div className="footer-links"><h4>الشركة</h4><a href="#services">الخدمات</a><a href="#industries">القطاعات</a><a href="#process">آلية العمل</a><a href="#projects">المشاريع</a></div>
        <div className="footer-links"><h4>الحلول</h4><a href="#services">ERP وCRM</a><a href="#services">الذكاء الاصطناعي</a><a href="#services">الحلول السحابية</a><a href="#services">الأمن السيبراني</a></div>
        <div className="footer-cta"><h4>لنبنِ شيئًا استثنائيًا</h4><a href="#contact">ابدأ المحادثة <ArrowUp size={17}/></a><div><a aria-label="LinkedIn" href="#"><BriefcaseBusiness/></a><a aria-label="Instagram" href="#"><Camera/></a><a aria-label="YouTube" href="#"><Video/></a></div></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 HOLOL NAWAR. جميع الحقوق محفوظة.</span><span>صُمم ليعكس التقنية التي نصنعها.</span></div>
    </footer>
  );
}
