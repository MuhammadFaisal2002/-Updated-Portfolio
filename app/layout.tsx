import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import VisitorBeacon from "@/components/VisitorBeacon";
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
  title: "Faisal Abshar | Full Stack Developer",
  description: "Portfolio of Muhammad Faisal Abshar, a Full Stack Developer specializing in Next.js, React, Node.js, and Laravel.",
  verification: {
    google: "wK1zG3OzfeCAkxiSW-X8gC6IDiEYE9WIsJiPWPn94l4",
  },
};

// Runs before hydration so a saved light theme never flashes dark first.
const themeInitScript =
  "try{if(localStorage.getItem('theme')==='light'){document.documentElement.setAttribute('data-theme','light')}}catch(e){}";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased bg-background text-foreground`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        {children}
        <VisitorBeacon />
        <Analytics />
      </body>
    </html>
  );
}
