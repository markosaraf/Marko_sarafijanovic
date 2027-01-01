import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./cyber-font.css";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider, LanguageSwitcher } from '@/components/language';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// MY ACTUAL PRIMARY DOMAIN
const SITE_URL = "https://marko-sarafijanovic.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // ADDED: Canonical URL to prevent duplicate content issues
  alternates: {
    canonical: SITE_URL,
  },
  title: "Marko Sarafijanovic | Teaching, Tesla, Quizlet Gravity & Web Projects",
  description: "Substitute teacher in primary school and Full Self-Driving advocate. Passionate about teaching maths and languages. Studying at PHZH Zurich. Creator of Quizlet Gravity and Tesla enthusiast.",
  keywords: ["Marko Sarafijanovic", "Marko Adliswil", "Marko Zurich", "Marko Zürich", "Marko PHZH", "Marko Pädagogische Hochschule Zürich", "Marko Tesla", "Marko Tennis", "Marko TCA", "Marko Tennis Club Adliswil", "Primary School Teacher", "Substitute Teacher", "Tesla", "FSD", "Full Self-Driving", "Electric Vehicles", "Technology", "Innovation", "Zurich", "Adliswil", "PHZH"],
  authors: [{ name: "Marko Sarafijanovic" }],
  verification: {
    google: "XNdxdzJoIyaAlcZ8zYeLySFGgrZPgQA6zhD3TooUBv0",
    other: {
      "msvalidate.01": "18DD126B8F12F114B80F29FF792C5B14"
    }
  },
icons: {
  icon: "/favicon.ico",
  apple: "/favicon.ico",
},
  openGraph: {
    title: "Marko Sarafijanovic | Teaching, Tesla, Quizlet Gravity & Web Projects",
    description: "Substitute teacher in primary school and Full Self-Driving advocate. Passionate about teaching maths and languages. Studying at PHZH Zurich. Creator of Quizlet Gravity and Tesla enthusiast.",
    // FIXED: Now points to your actual website
    url: SITE_URL,
    siteName: "Marko Sarafijanovic",
    type: "website",
    images: ["/opengraph-image-homepage.png?v=20261107"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marko Sarafijanovic | Teaching, Tesla, Quizlet Gravity & Web Projects",
    description: "Substitute teacher in primary school and Full Self-Driving advocate. Passionate about teaching maths and languages. Studying at PHZH Zurich. Creator of Quizlet Gravity and Tesla enthusiast.",
    creator: "@MarkoSaraf2004",
    images: ["/opengraph-image-homepage.png?v=20261107"],
  },
  // ADDED: Tell robots to index this page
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
  return (
    // To restore the previous typography, remove data-site-font="cyber".
    // Previous: <html lang="en" suppressHydrationWarning>
    <html lang="en" data-site-font="cyber" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <LanguageProvider>
          <LanguageSwitcher />
          <div style={{ position: 'relative' }}>{children}</div>
          <Toaster />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
