import type { Metadata } from "next";
import {
  Syne,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Inter_Tight,
  Caveat_Brush,
  Anton,
} from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import MousePaintCanvas from "@/components/effects/MousePaintCanvas";
import SvgMaskDefs from "@/components/media/SvgMaskDefs";
import { SITE_META } from "@/data/content";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const caveatBrush = Caveat_Brush({
  subsets: ["latin"],
  variable: "--font-caveat-brush",
  weight: ["400"],
});

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: `${SITE_META.title} | Sankalp Mane`,
  description: SITE_META.tagline,
  verification: {
    google: "1VMRP0PMWY5k5DDPI39JvOLdxpVlfxjQ6DXHVBHCTa4",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} ${interTight.variable} ${caveatBrush.variable} ${anton.variable} dark`}
    >
      <body className="min-h-screen bg-[#08080A] text-[#F4F5F7] font-[family-name:var(--font-sans)] antialiased">
        <SvgMaskDefs />
        <MousePaintCanvas />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
