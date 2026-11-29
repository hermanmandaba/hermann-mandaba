import type { Metadata } from "next";
import { Inter, Instrument_Serif, Caveat } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { QueryProvider } from "@/components/layout/QueryProvider";
import { LangProvider } from "@/lib/context";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  title: "Hermann Mandaba — Full-Stack Developer",
  description:
    "Portfolio professionnel de Hermann Mandaba, développeur web full-stack spécialisé en React, Next.js, TypeScript, Node.js.",
  keywords: ["developer", "full-stack", "react", "next.js", "typescript", "portfolio"],
  authors: [{ name: "Hermann Mandaba" }],
  openGraph: {
    title: "Hermann Mandaba — Full-Stack Developer",
    description:
      "Je conçois et développe des applications web modernes, performantes et évolutives.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${sans.variable} ${serif.variable} ${hand.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <QueryProvider>
            <LangProvider>{children}</LangProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
