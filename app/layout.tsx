import type { Metadata } from "next";
import { instrumentSerif, geist, geistMono } from "@/lib/fonts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GrainTexture from "@/components/ui/GrainTexture";
import ScrollToTop from "@/components/ui/ScrollToTop";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://axiome-studio.fr"),
  title: {
    default: "Axiome Web Studio | Sites web premium pour professionnels exigeants",
    template: "%s | Axiome Web Studio",
  },
  description: "Studio de création web premium. Un site qui vous ressemble, livré en 1 à 3 semaines et sans vous ruiner. Pour professionnels libéraux, TPE et marques ambitieuses. À partir de 990 euros HT.",
  keywords: [
    "studio web premium",
    "création site internet",
    "site professionnel libéral",
    "site web TPE",
    "Next.js freelance",
    "site design sur mesure",
    "Axiome Web Studio",
  ],
  authors: [{ name: "Jason", url: "https://axiome-studio.fr" }],
  creator: "Axiome Web Studio",
  publisher: "Axiome Web Studio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://axiome-studio.fr",
    siteName: "Axiome Web Studio",
    title: "Axiome Web Studio | Sites web premium pour professionnels exigeants",
    description: "Un site qui vous ressemble, livré en 3 semaines et sans vous ruiner. À partir de 990 euros HT.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Axiome Web Studio",
    description: "Sites web premium pour professionnels exigeants. À partir de 990 euros HT.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      className={`${instrumentSerif.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body>
        <GrainTexture />
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
