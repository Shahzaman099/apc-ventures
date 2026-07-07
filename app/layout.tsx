import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Chatbot } from "@/components/Chatbot";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

import "./globals.css";

export const metadata: Metadata = {
  title: "APC Ventures | Innovate - Build - Grow",
  description:
    "APC Ventures builds world-class software, AI products, SaaS platforms, and digital experiences for ambitious startups and enterprises.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/apc-ventures-logo.png"
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
