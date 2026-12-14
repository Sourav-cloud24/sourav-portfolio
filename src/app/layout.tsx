
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sourav Dash | Frontend Developer",
    template: "%s | Sourav Dash",
  },

  description:
    "Sourav Dash is a Frontend Developer specializing in React, Next.js, TypeScript and AI-integrated web applications.",

  keywords: [
    "Sourav Dash",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "AI Integration",
    "Web Developer Portfolio",
  ],

  authors: [{ name: "Sourav Dash" }],

  openGraph: {
    title: "Sourav Dash | Frontend Developer",
    description:
      "Explore my portfolio, technical skills, professional experience and projects.",
    siteName: "Sourav Dash Portfolio",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sourav Dash | Frontend Developer",
    description:
      "Explore my portfolio, technical skills, professional experience and projects.",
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
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
