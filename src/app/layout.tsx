import "./globals.css";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

export const metadata = {
  metadataBase: new URL('https://tiffanyleondigitalagency.com'),
  title: {
    default: "Tiffany León - Agencia Digital | SEO y Marketing Digital en Santo Domingo",
    template: "%s | Tiffany León Digital Agency"
  },
  description: "Agencia SEO y marketing digital en Santo Domingo. Posicionamiento web en Google, SEO local, publicidad digital y gestión de redes sociales para crecer visibilidad, leads y ventas.",
  keywords: [
    "seo santo domingo",
    "posicionamiento web rd",
    "agencia seo republica dominicana",
    "marketing digital republica dominicana",
    "community manager santo domingo",
    "branding republica dominicana",
    "diseño grafico santo domingo",
    "redes sociales republica dominicana",
    "tiffany leon",
    "agencia publicidad santo domingo",
    "marketing digital rd",
    "social media manager rd",
    "seo local google business profile",
    "google ads republica dominicana"
  ],
  authors: [{ name: "Tiffany León", url: "https://tiffanyleon.com" }],
  creator: "Tiffany León",
  publisher: "Tiffany León Digital Agency",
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
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/favicon-48x48.png', type: 'image/png', sizes: '48x48' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/images/tifa/logo1.png?v=1' },
    ],
    shortcut: ['/favicon.ico', '/favicon-48x48.png'],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: "Tiffany León - Agencia Digital | SEO, Marketing y Branding en Santo Domingo",
    description: "SEO, SEO local y marketing digital para escalar tu visibilidad y ventas. +20 clientes, +50 proyectos. Contáctanos: +1 (849) 620-2629",
    url: "https://tiffanyleondigitalagency.com",
    siteName: "Tiffany León Digital Agency",
    locale: "es_DO",
    type: "website",
    images: [
      {
        url: '/images/tifa/logo1.png?v=1',
        width: 1200,
        height: 630,
        alt: 'Tiffany León - Agencia Digital en Santo Domingo',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Tiffany León - Agencia Digital (SEO & Marketing)",
    description: "SEO, posicionamiento web y publicidad digital en Santo Domingo, RD",
    creator: '@tiffanyleon',
    images: ['/images/tifa/logo1.png?v=1'],
  },
  alternates: {
    canonical: "https://tiffanyleondigitalagency.com",
    languages: {
      'es-DO': 'https://tiffanyleondigitalagency.com',
      'en-US': 'https://tiffanyleondigitalagency.com/en',
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Tiffany León Digital Agency",
    "description": "Agencia SEO y marketing digital en Santo Domingo. Posicionamiento web en Google, SEO local y publicidad digital.",
    "url": "https://tiffanyleondigitalagency.com",
    "logo": "https://tiffanyleondigitalagency.com/images/tifa/logo1.png",
    "image": "https://tiffanyleondigitalagency.com/images/tifa/logo1.png",
    "telephone": "+18496202629",
    "email": "digitalagencybytl@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Santo Domingo",
      "addressRegion": "Distrito Nacional",
      "addressCountry": "DO"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "18.4861",
      "longitude": "-69.9312"
    },
    "founder": {
      "@type": "Person",
      "name": "Tiffany León",
      "jobTitle": "SEO & Founder"
    },
    "sameAs": ["https://www.instagram.com/tiffanyleondigitalagency/"],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "reviewCount": "20"
    },
    "priceRange": "$$",
    "openingHours": "Mo-Fr 09:00-18:00",
    "areaServed": {
      "@type": "Country",
      "name": "República Dominicana"
    },
    "offers": {
      "@type": "AggregateOffer",
      "itemOffered": [
        {"@type": "Service", "name": "SEO y posicionamiento web"},
        {"@type": "Service", "name": "SEO local (Google Business Profile)"},
        {"@type": "Service", "name": "Publicidad digital (Google Ads / Meta Ads)"},
        {"@type": "Service", "name": "Gestión de redes sociales"}
      ]
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://tiffanyleondigitalagency.com/?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="es" dir="ltr" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${montserrat.variable} antialiased min-h-screen bg-primary-gray text-primary-black`}
      >
        {children}
      </body>
    </html>
  );
}
