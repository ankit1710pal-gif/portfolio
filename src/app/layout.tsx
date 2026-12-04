import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ankit Pal — Frontend Developer & UI Systems Engineer",
  description:
    "Frontend engineering portfolio of Ankit Pal — crafting fast, accessible React, Next.js, and TypeScript interfaces backed by resilient APIs and AI workflows.",
  keywords: [
    "Ankit Pal",
    "Frontend Developer",
    "Frontend Engineer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "UI Engineer",
    "ABV-IIITM Gwalior",
    "Portfolio",
  ],
  openGraph: {
    title: "Ankit Pal — Frontend Developer & UI Systems Engineer",
    description:
      "Crafting React, Next.js & TypeScript interfaces that feel effortless — with interactive product prototypes and UI craft experiments.",
    type: "website",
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
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-white text-ink antialiased selection:bg-[#1344b2]/15 selection:text-[#1344b2]">
        {children}
      </body>
    </html>
  );
}
