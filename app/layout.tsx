import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Chatbot } from "@/components/Chatbot";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

import "./globals.css";

const siteUrl = "https://apc-ventures.vercel.app/";
const socialLinks = [
  "https://www.linkedin.com/company/apc-ventures/",
  "https://www.facebook.com/apcventures.tech/",
  "https://www.instagram.com/apcventures.tech/"
];
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "APC Ventures",
  url: siteUrl,
  logo: `${siteUrl}apc-ventures-logo.png`,
  email: "apcventures.tech@gmail.com",
  telephone: "+923068638070",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+923068638070",
      email: "apcventures.tech@gmail.com",
      contactType: "customer support",
      availableLanguage: ["en"]
    }
  ],
  sameAs: socialLinks
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "APC Ventures | Innovate - Build - Grow",
  description:
    "APC Ventures builds world-class software, AI products, SaaS platforms, and digital experiences for ambitious startups and enterprises.",
  alternates: {
    canonical: siteUrl
  },
  openGraph: {
    title: "APC Ventures | Innovate - Build - Grow",
    description:
      "APC Ventures builds world-class software, AI products, SaaS platforms, and digital experiences for ambitious startups and enterprises.",
    url: siteUrl,
    siteName: "APC Ventures",
    type: "website",
    images: [
      {
        url: "/apc-ventures-logo.png",
        alt: "APC Ventures logo"
      }
    ]
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/apc-ventures-logo.png"
  },
  other: {
    "contact:email": "apcventures.tech@gmail.com",
    "contact:phone_number": "+923068638070",
    "contact:whatsapp": "https://wa.me/923068638070",
    "og:see_also": socialLinks
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
