import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { CartProvider } from "@/context/cart-context";
import { Toaster } from "sonner";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://smarttime.pk";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SmartTime Pakistan - Premium Smart Watches | Buy Online",
    template: "%s | SmartTime Pakistan",
  },
  description:
    "Pakistan's #1 destination for premium smart watches. Shop fitness trackers, luxury smartwatches, sports watches & more. Free shipping, 2-year warranty, authentic products.",
  keywords: [
    "smart watch pakistan",
    "buy smartwatch online",
    "fitness tracker",
    "apple watch alternative",
    "samsung galaxy watch",
    "garmin pakistan",
    "sports watch",
    "luxury smartwatch",
    "health monitoring watch",
    "GPS watch",
    "smartwatch lahore",
    "smartwatch karachi",
    "best smartwatch pakistan",
  ],
  authors: [{ name: "SmartTime Pakistan" }],
  creator: "SmartTime Pakistan",
  publisher: "SmartTime Pakistan",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteUrl,
    siteName: "SmartTime Pakistan",
    title: "SmartTime Pakistan - Premium Smart Watches | Buy Online",
    description:
      "Pakistan's #1 destination for premium smart watches. Shop fitness trackers, luxury smartwatches, sports watches & more. Free shipping & 2-year warranty.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "SmartTime Pakistan - Premium Smart Watches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SmartTime Pakistan - Premium Smart Watches",
    description:
      "Shop premium smart watches in Pakistan. Fitness trackers, luxury & sports watches. Free shipping & 2-year warranty.",
    images: [`${siteUrl}/twitter-image.jpg`],
    creator: "@smarttimepk",
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "E-commerce",
  verification: {
    google: "google-site-verification-code",
  },
  other: {
    "geo.region": "PK",
    "geo.placename": "Lahore",
    "og:price:currency": "PKR",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SmartTime Pakistan",
  alternateName: "SmartTime",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description: "Pakistan's premier destination for premium smart watches",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+92-300-1234567",
    contactType: "customer service",
    availableLanguage: ["English", "Urdu"],
  },
  sameAs: [
    "https://facebook.com/smarttimepk",
    "https://instagram.com/smarttimepk",
    "https://twitter.com/smarttimepk",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SmartTime Pakistan",
  url: siteUrl,
  description: "Premium Smart Watches Store in Pakistan",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${siteUrl}/collection?search={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "SmartTime Pakistan",
  description: "Premium Smart Watches & Wearables Store",
  image: `${siteUrl}/store-image.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Main Boulevard",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    postalCode: "54000",
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 31.5204,
    longitude: 74.3587,
  },
  telephone: "+92-300-1234567",
  priceRange: "₨₨₨",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "12:00",
      closes: "20:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="antialiased">
        <CartProvider>
          <Header />
          {children}
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1a1a24",
                border: "1px solid #2d3748",
                color: "#f7fafc",
              },
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
