import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/headers/Header';
import { Footer } from '@/components/Footer';

const BASE_URL = 'https://uniqueairduct.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Unique Air Duct | Air Duct Cleaning Los Angeles, CA | Free Estimates',
    template: '%s | Unique Air Duct — Los Angeles, CA',
  },
  description:
    'Unique Air Duct delivers NADCA-certified air duct cleaning, dryer vent cleaning, mold remediation, and indoor air quality testing across Los Angeles and Southern California. Same-week scheduling, flat-rate pricing, 100% satisfaction guaranteed.',
  keywords: [
    'air duct cleaning Los Angeles',
    'air duct cleaning near me',
    'HVAC cleaning Los Angeles',
    'dryer vent cleaning Los Angeles',
    'mold remediation ducts California',
    'indoor air quality testing Los Angeles',
    'NADCA certified duct cleaning',
    'air duct cleaning Southern California',
    'duct cleaning Los Angeles CA',
    'residential air duct cleaning',
    'commercial air duct cleaning',
    'air duct sanitizing Los Angeles',
    'HVAC coil cleaning California',
    'air duct sealing Los Angeles',
  ],
  authors: [{ name: 'Unique Air Duct', url: BASE_URL }],
  creator: 'Unique Air Duct',
  publisher: 'Unique Air Duct',
  openGraph: {
    title: 'Unique Air Duct | Air Duct Cleaning Los Angeles, CA',
    description:
      'NADCA-certified air duct cleaning, dryer vent cleaning, mold remediation, and indoor air quality testing across Los Angeles and Southern California.',
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'Unique Air Duct',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unique Air Duct | Air Duct Cleaning Los Angeles, CA',
    description:
      'NADCA-certified air duct cleaning across Los Angeles and Southern California. Same-week scheduling, flat-rate pricing.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  other: {
    'geo.region': 'US-CA',
    'geo.placename': 'Los Angeles, California',
    'geo.position': '34.0522;-118.2437',
    ICBM: '34.0522, -118.2437',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-background text-text-primary antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        {/* Floating call button - mobile only */}
        <a
          href="tel:5558472190"
          className="md:hidden fixed bottom-6 right-6 z-50 bg-primary text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg"
          aria-label="Call Unique Air Duct"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        </a>
      </body>
    </html>
  );
}
