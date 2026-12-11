import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BRAND } from "@/data/akam";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://akamphysiotherapycentre.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${BRAND.name} | Sundarapuram, Coimbatore`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Healing Starts At Home. Healing Starts At AKAM. Personalised physiotherapy, root-cause evaluation, pain relief, and functional rehabilitation in Sundarapuram, Coimbatore.",
  keywords: [
    "AKAM Physiotherapy Centre",
    "Physiotherapy Sundarapuram Coimbatore",
    "Functional Rehabilitation Coimbatore",
    "MSK Pain Relief",
    "Geriatric Physiotherapy Coimbatore",
    "Ortho Rehab",
    "Neuro Rehab",
  ],
  icons: {
    icon: "/brand/akam-favicon.png",
    shortcut: "/brand/akam-favicon.png",
    apple: "/brand/akam-favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.heroSupporting,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: BRAND.name,
    description: BRAND.heroSupporting,
    telephone: `+91-${BRAND.phoneDisplay}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "14/67 LIC Colony, 3rd Street, Kurichi Industrial Estate",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      postalCode: "641021",
      addressCountry: "IN",
    },
    areaServed: "Coimbatore",
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#F5F6F6] text-[#072B2E] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
