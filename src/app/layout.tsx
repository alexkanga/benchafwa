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
  title: "AfwaBench - Plateforme de Benchmarking AAEA",
  description: "La première plateforme de communication et d'échange de données entre le grand public et les professionnels du milieu de l'eau. Indicateurs de performance, analyse en temps réel et benchmarking.",
  keywords: ["AfwaBench", "AAEA", "AFWASA", "Benchmarking", "Indicateurs", "Performance", "Eau", "Assainissement", "Afrique"],
  authors: [{ name: "AAEA - African Water and Sanitation Association" }],
  icons: {
    icon: "/logo_aaea.jpg",
  },
  openGraph: {
    title: "AfwaBench - Plateforme de Benchmarking",
    description: "Plateforme de benchmarking pour les opérateurs d'eau et d'assainissement",
    type: "website",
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
