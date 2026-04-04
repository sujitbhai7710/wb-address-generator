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
  title: "Random Address Generator - West Bengal",
  description: "Generate random valid addresses from Tarakeswar, Champadanga, Arambagh, and Haripal regions of Hooghly District, West Bengal.",
  keywords: ["address generator", "West Bengal", "Hooghly", "Tarakeswar", "Champadanga", "Arambagh", "Haripal", "random address", "India"],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Random Address Generator - West Bengal",
    description: "Generate random valid addresses from Hooghly District, West Bengal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Random Address Generator - West Bengal",
    description: "Generate random valid addresses from Hooghly District, West Bengal",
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
