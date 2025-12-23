import type { Metadata } from "next";
import {
  Inter,
  Playfair_Display,
  Great_Vibes,
  Roboto,
  Dancing_Script,
  Montserrat,
  Pacifico,
  Amatic_SC,
  Cinzel,
  Satisfy,
  Quicksand
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const greatVibes = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-great-vibes" });
const roboto = Roboto({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-roboto" });
const dancingScript = Dancing_Script({ subsets: ["latin"], variable: "--font-dancing" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const pacifico = Pacifico({ weight: "400", subsets: ["latin"], variable: "--font-pacifico" });
const amaticSC = Amatic_SC({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-amatic" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const satisfy = Satisfy({ weight: "400", subsets: ["latin"], variable: "--font-satisfy" });
const quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand" });

export const metadata: Metadata = {
  title: "Holiday Wish Cards | Christmas & New Year Generator",
  description: "Create free Christmas & New Year holiday wish cards online. Generate, edit, and download festive cards instantly.",
  keywords: ["holiday cards", "Christmas cards", "New Year cards", "wish card generator"],
  openGraph: {
    title: "Holiday Wishes - Send Christmas & New Year Greetings",
    description: "Design your personalized holiday cards in seconds.",
    type: 'website',
    locale: 'en_US',
    siteName: 'Holiday Wishes',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Holiday Wishes - AI Christmas & New Year Cards",
    description: "Create and send beautiful, AI-designed Christmas and New Year cards instantly.",
  }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

import { AuthProvider } from "@/context/AuthContext";

// ... (imports)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-0000000000000000"}`} crossOrigin="anonymous"></script>
      </head>
      <body
        suppressHydrationWarning={true}
        className={`
          ${inter.variable} 
          ${playfair.variable} 
          ${greatVibes.variable} 
          ${roboto.variable} 
          ${dancingScript.variable}
          ${montserrat.variable}
          ${pacifico.variable}
          ${amaticSC.variable}
          ${cinzel.variable}
          ${satisfy.variable}
          ${quicksand.variable}
          antialiased min-h-screen flex flex-col bg-background text-foreground selection:bg-holiday-gold/30
        `}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "Holiday Wish Card Generator",
              "url": "https://yourdomain.com",
              "description": "Generate, edit, and download Christmas & New Year holiday cards online.",
              "applicationCategory": "EntertainmentApplication",
              "operatingSystem": "Web",
            }),
          }}
        />
        <AuthProvider>
          <Header />
          <main className="flex-grow container mx-auto px-4 py-8">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
