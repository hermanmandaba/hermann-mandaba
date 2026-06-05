import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { QueryProvider } from "@/components/layout/QueryProvider";
import { LangProvider } from "@/lib/context";
import "./globals.css";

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
    <html lang="fr" suppressHydrationWarning>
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
