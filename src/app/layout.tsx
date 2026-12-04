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
  title: "Ankit Pal — Full-Stack & AI Systems Engineer",
  description:
    "Portfolio of Ankit Pal, Computer Science undergraduate at ABV-IIITM Gwalior building full-stack web applications, RAG document engines, and role-based platforms.",
  keywords: [
    "Ankit Pal",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "RAG",
    "ABV-IIITM Gwalior",
    "Portfolio",
  ],
  openGraph: {
    title: "Ankit Pal — Full-Stack & AI Systems Engineer",
    description:
      "Full-stack web platforms, pgvector RAG pipelines, and AI systems built with quiet precision.",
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
