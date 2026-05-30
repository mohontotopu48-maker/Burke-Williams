import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Burke Williams — Multi-Faceted Analysis Dashboard",
  description:
    "Comprehensive analysis of Burke Williams Day Spa — website content extraction, competitor landscape research, customer review aggregation, and strategic insights.",
  keywords: [
    "Burke Williams",
    "Day Spa",
    "Analysis",
    "Competitor Research",
    "Customer Reviews",
    "Wellness Industry",
  ],
  authors: [{ name: "Burke Williams Analysis Team" }],
  openGraph: {
    title: "Burke Williams — Multi-Faceted Analysis",
    description:
      "Comprehensive analysis of California's premier day spa — content, competitors, reviews, and insights.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Burke Williams — Multi-Faceted Analysis",
    description:
      "Comprehensive analysis of California's premier day spa — content, competitors, reviews, and insights.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
