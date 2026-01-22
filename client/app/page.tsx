import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesGrid } from "@/components/sections/FeaturesGrid";
import { PricingSection } from "@/components/sections/PricingSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { BookingModal } from "@/components/sections/BookingModal";
import { siteMetadata } from "@/data/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: 'https://bridgebyobsidian.com',
    siteName: 'Bridge by Obsidian',
    images: [
      {
        url: '/og-image.jpg', // Placeholder
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_NG',
    type: 'website',
  },
};

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CoworkingSpace',
    name: 'Bridge by Obsidian',
    image: 'https://bridgebyobsidian.com/logo.png',
    '@id': 'https://bridgebyobsidian.com',
    url: 'https://bridgebyobsidian.com',
    telephone: siteMetadata.phone,
    email: siteMetadata.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Akoka',
      addressLocality: 'Yaba',
      addressRegion: 'Lagos',
      addressCountry: 'NG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 6.5167, // Yaba approx coords
      longitude: 3.3867
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday'
        ],
        opens: '08:00',
        closes: '20:00'
      }
    ],
    priceRange: '₦₦',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen relative bg-background selection:bg-accent/30 selection:text-accent-foreground scroll-smooth">
        <Header />
        <HeroSection />
        <FeaturesGrid />
        <PricingSection />
        <LocationSection />
        <div className="fixed bottom-6 right-6 z-50 md:hidden">
          <BookingModal />
        </div>
        <Footer />
      </main>
    </>
  );
}
