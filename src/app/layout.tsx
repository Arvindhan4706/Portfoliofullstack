import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { siteConfig } from "@/data/site";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Teseract Creative Studios — Creative Website Design & AI Studio`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "We don’t build ordinary websites. Interactive, thoughtful, and tailor-made web platforms and AI-powered digital experiences by Arvindhan SM — Teseract Creative Studios.",
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  keywords: [
    "Arvindhan SM",
    "Teseract Creative Studios",
    "Website Design Studio",
    "Full-Stack Developer",
    "AI Engineer",
    "Chennai Institute of Technology",
    "CodeMind",
    "VoiceGuard AI",
    "CyberShield AI",
    "LedgerOS",
    "ANDZEE",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  openGraph: {
    title: `${siteConfig.name} | Teseract Creative Studios — Creative Website Design & AI Studio`,
    description:
      "We create interactive, thoughtful and tailor-made digital experiences for businesses that want to be different.",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} — Teseract Creative Studios`,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Teseract Creative Studios`,
    description:
      "We create interactive, thoughtful and tailor-made digital experiences for businesses that want to be different.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Founder, AI & ML Engineer, Full-Stack Developer",
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.education.institution,
    },
    sameAs: [siteConfig.github, siteConfig.linkedin],
  };

  return (
    <html
      lang="en"
      data-tone-state="dark"
      data-tone="dark"
      className={`dark ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-transparent text-[#f4f4f2] font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />
        <MotionProvider>
          <IntroLoader />
          <div className="min-h-screen flex flex-col bg-transparent text-[#f4f4f2] overflow-x-clip">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
