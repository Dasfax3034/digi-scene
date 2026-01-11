import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "DigiScene - Création de sites web pour le spectacle vivant | Théâtre, Danse, Musique, Production",
  description: siteConfig.description,
  keywords: siteConfig.keywords.join(", "),
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: siteConfig.url,
  },
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.creator,
  openGraph: {
    type: siteConfig.openGraph.type as "website",
    locale: siteConfig.openGraph.locale,
    url: siteConfig.url,
    siteName: siteConfig.openGraph.siteName,
    title: "DigiScene - Création de sites web pour le spectacle vivant",
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "DigiScene - Sites web pour le spectacle vivant",
      },
    ],
  },
  twitter: {
    card: siteConfig.twitter.card as "summary_large_image",
    title: "DigiScene - Sites web pour le spectacle vivant",
    description: "Augmentez votre visibilité, remplissez vos salles et développez votre présence digitale",
    images: [siteConfig.ogImage],
    creator: siteConfig.twitter.creator,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    "geo.region": "FR",
    "geo.placename": "Paris",
    "geo.position": "48.8566;2.3522",
    "ICBM": "48.8566, 2.3522",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`font-sans`}>
      <head>
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ 
            __html: JSON.stringify(siteConfig.structuredData) 
          }}
          strategy="beforeInteractive"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
