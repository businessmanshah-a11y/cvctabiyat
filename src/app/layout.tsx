import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AmbientAuras } from "@/components/motion/AmbientAuras";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SITE_META } from "@/data/site";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const peyda = localFont({
  src: [
    { path: "../../public/fonts/peyda/PeydaWebFaNum-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/peyda/PeydaWebFaNum-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/peyda/PeydaWebFaNum-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/peyda/PeydaWebFaNum-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-peyda",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://naturehub.ir"),
  title: {
    default: `${SITE_META.brandFa} | مرکز نوآوری و سرمایه‌گذاری خطرپذیر هلدینگ طبیعت`,
    template: `%s | ${SITE_META.brandFa}`,
  },
  description: SITE_META.tagline,
  openGraph: {
    title: `${SITE_META.brandFa} | مرکز نوآوری و CVC هلدینگ طبیعت`,
    description: SITE_META.tagline,
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/images/home-hero-main-960.webp", width: 960, height: 960, alt: "Nature Hub" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_META.brandFa} | مرکز نوآوری و CVC هلدینگ طبیعت`,
    description: SITE_META.tagline,
    images: ["/images/home-hero-main-960.webp"],
  },
};

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_META.brandFa,
  alternateName: SITE_META.brandEn,
  description: SITE_META.tagline,
  telephone: "+98-21-47190000",
  email: SITE_META.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tehran",
    addressCountry: "IR",
    streetAddress: SITE_META.address,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={peyda.variable}>
      <head>
        <link
          rel="preload"
          as="image"
          href={`${BASE_PATH}/images/home-hero-main-960.webp`}
          imageSrcSet={`${BASE_PATH}/images/home-hero-main-420.webp 420w, ${BASE_PATH}/images/home-hero-main-640.webp 640w, ${BASE_PATH}/images/home-hero-main-960.webp 960w`}
          imageSizes="(max-width: 640px) 92vw, (max-width: 1024px) 88vw, 600px"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
      </head>
      <body className="min-h-screen bg-[#F8FAF8] text-[#133A27] antialiased selection:bg-[#1F6B43] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[70] focus:rounded-full focus:bg-[#133A27] focus:px-4 focus:py-2 focus:text-[13px] focus:font-bold focus:text-white"
        >
          پرش به محتوای اصلی
        </a>
        <ScrollProgress />
        <AmbientAuras />
        <SiteHeader />
        <MotionProvider>
          <main id="main-content" className="min-h-[70vh]">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
