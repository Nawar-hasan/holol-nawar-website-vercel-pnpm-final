"use client";

import { FormEvent, useState } from "react";
import { ArrowLeft, CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "البريد الرسمي للشركة";
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || "رقم واتساب الشركة";
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section className="section contact" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container contact-grid">
        <div>
          <SectionHeading label="لنبدأ من الكلمة" title="ما الفكرة التي تريد تحويلها إلى واقع؟" description="أرسل نبذة عن مشروعك، وسنرتب الرؤية التقنية ونقترح الخطوة الأولى المناسبة." />
          <div className="contact-points">
            <div><MessageCircle /><span><b>استشارة أولية</b><small>لفهم الاحتياج وتحديد نطاق المشروع</small></span></div>
            <div><Mail /><span><b>{contactEmail}</b><small>للتواصل واستقبال تفاصيل المشاريع</small></span></div>
            <div><Phone /><span><b>{contactPhone}</b><small>اتصال مباشر أو واتساب</small></span></div>
          </div>
          <blockquote>“في البدء كانت الكلمة، ثم أصبحت فكرة، ثم بنينا لها نظامًا.”</blockquote>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="form-row"><label>الاسم<input required name="name" placeholder="الاسم الكامل" /></label><label>اسم الشركة<input name="company" placeholder="اسم الشركة أو المؤسسة" /></label></div>
          <div className="form-row"><label>البريد الإلكتروني<input required type="email" name="email" placeholder="name@company.com" /></label><label>رقم الهاتف<input required name="phone" placeholder="+963 ..." /></label></div>
          <label>نوع الحل<select name="service" defaultValue=""><option value="" disabled>اختر الخدمة الأقرب</option><option>نظام ERP أو CRM</option><option>أتمتة شركة أو مؤسسة</option><option>نظام طبي</option><option>موقع أو منصة ويب</option><option>تطبيق هاتف</option><option>ذكاء اصطناعي وبيانات</option><option>سحابة وأمن سيبراني</option><option>حل مخصص آخر</option></select></label>
          <label>حدّثنا عن المشروع<textarea required name="message" rows={5} placeholder="ما المشكلة؟ من سيستخدم النظام؟ وما النتيجة التي تريد الوصول إليها؟" /></label>
          <button className="button primary form-submit" type="submit">إرسال طلب المشروع <ArrowLeft size={19}/></button>
          {sent && <div className="form-success"><CheckCircle2 size={19}/> تم تجهيز النموذج بنجاح. اربطيه بالبريد أو الـCRM قبل الإطلاق الرسمي.</div>}
        </form>
      </div>
    </section>
  );
}
