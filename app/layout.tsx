import type { Metadata } from "next";
import { plusJakartaSans, geist, geistMono } from "@/lib/fonts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTAFlottant from "@/components/ui/CTAFlottant";
import GrainTexture from "@/components/ui/GrainTexture";
import CustomCursor from "@/components/ui/CustomCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "Axiome Web Studio",
  description:
    "Studio de création web premium pour TPE et indépendants. Sites modernes, livrés en 7 jours.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${plusJakartaSans.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body>
        <GrainTexture />
        <CustomCursor />
        <Header />
        {children}
        <Footer />
        <CTAFlottant />
      </body>
    </html>
  );
}
