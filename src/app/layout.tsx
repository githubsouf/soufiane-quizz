import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";

// Source Sans is the open sibling of AXA's corporate "Source Sans Pro" (body/UI).
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-sans",
  display: "swap",
});

// Source Serif echoes AXA's editorial "Publico" serif used for big statements.
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Le Quiz de Soufiane — AXA Edition",
  description:
    "Un quiz maison, drôle et impitoyable pour savoir qui connaît vraiment Soufiane.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${sourceSans.variable} ${sourceSerif.variable}`}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
