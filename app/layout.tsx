import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "HOLOL NAWAR | حلول نوار التقنية والبرمجية",
  description:
    "حلول نوار شركة متخصصة في أتمتة الأعمال، الأنظمة المؤسسية، تطوير المواقع والتطبيقات، الذكاء الاصطناعي، الخدمات السحابية والأمن السيبراني.",
  keywords: [
    "حلول نوار",
    "Holol Nawar",
    "تطوير برمجيات",
    "ERP",
    "CRM",
    "أتمتة الأعمال",
    "الذكاء الاصطناعي",
    "الأمن السيبراني",
  ],
  icons: { icon: "/icon.png", apple: "/icon.png" },
  openGraph: {
    title: "HOLOL NAWAR",
    description: "في البدء كانت الكلمة — ومنها نصنع حلولًا رقمية تغيّر الأعمال.",
    images: ["/logo-original.png"],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
