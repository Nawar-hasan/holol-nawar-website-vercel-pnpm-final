# HOLOL NAWAR Website

## Vercel deployment

This package uses **pnpm 10** and **Node.js 20**. Before deployment, disable any custom Vercel Install Command, remove old `package-lock.json`, and keep `pnpm-lock.yaml` in the repository root. Vercel should auto-detect pnpm.

موقع تعريفي تفاعلي حديث لشركة **حلول نوار التقنية والبرمجية**، مبني باستخدام Next.js وReact وThree.js.

## المزايا

- واجهة عربية RTL كاملة ومتجاوبة.
- مشهد ثلاثي الأبعاد تفاعلي في الواجهة الرئيسية باستخدام React Three Fiber.
- حركات دخول وتمرير باستخدام Framer Motion.
- أقسام الخدمات، القطاعات، منهجية التنفيذ، نماذج المشاريع والتواصل.
- شعار الشركة الأصلي داخل المشروع.
- تحسينات أساسية لمحركات البحث وOpen Graph.
- لا يحتاج إلى قاعدة بيانات لتشغيل النسخة التعريفية.

## التشغيل محليًا

```bash
npm install
npm run dev
```

ثم افتح:

```text
http://localhost:3000
```

## بناء نسخة الإنتاج

```bash
npm run build
npm start
```

## الرفع على Vercel

1. ارفع المجلد إلى GitHub.
2. من Vercel اختر **Add New Project**.
3. اختر المستودع واضغط **Deploy**.
4. لا توجد متغيرات بيئة مطلوبة للنسخة الحالية.

## أمور يجب تعديلها قبل الإطلاق الرسمي

- ضبط البريد ورقم الهاتف والدومين عبر ملف `.env.local`.
- إضافة رقم واتساب وروابط LinkedIn وInstagram وYouTube.
- ربط نموذج التواصل بخدمة بريد أو CRM مثل Resend أو HubSpot.
- استبدال نماذج المشاريع بالمشاريع الفعلية وصورها.
- إضافة الدومين الرسمي في بيانات Open Graph وملف sitemap.

## التقنيات

- Next.js 16
- React 19
- Three.js
- React Three Fiber / Drei
- Framer Motion
- TypeScript
- CSS مخصص بدون قوالب جاهزة

## حل خطأ Vercel: Exit handler never called

تم تثبيت بيئة النشر على Node.js 22 وnpm 10 لتجنب خطأ npm الداخلي الذي قد يظهر مع البيئة الافتراضية الأحدث على Vercel.

إعدادات النشر المضمنة:

- Node.js: `22.x`
- npm: `10.x`
- Install Command: `npm ci --no-audit --no-fund`
- Build Command: `npm run build`

عند إعادة النشر على Vercel استخدم **Redeploy without build cache** أو امسح Build Cache أولًا.
