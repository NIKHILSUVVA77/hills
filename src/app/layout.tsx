import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "InnovateX Digital — We Engineer Obsession",
  description:
    "Attention is gravity. InnovateX Digital engineers digital gravity for personal brands, engagement campaigns, and reel production.",
  keywords: [
    "personal branding",
    "engagement campaigns",
    "reel production",
    "InnovateX Digital",
  ],
  openGraph: {
    title: "InnovateX Digital",
    description: "We don't chase attention. We engineer obsession.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${space.variable} ${syne.variable} ${mono.variable} bg-black text-[#b0b0b0]`}
    >
      <body className="noise-overlay scanlines vignette-overlay min-h-[100dvh] bg-black antialiased">
        {children}
      </body>
    </html>
  );
}
