import AboutSection from '@/components/sections/home/AboutSection';
import AccessoriesSection from '@/components/sections/home/AccessoriesSection';
import BikeSectionSwiper from '@/components/sections/home/BikeSectionSwiper';
import EmiCalculator from '@/components/sections/home/EmiCalculator';
import UpcomingEvents from '@/components/sections/home/Event';
import FAQSection from '@/components/sections/home/FAQSection';
import HeroSection from '@/components/sections/home/HeroSection';
import PopularBikes from '@/components/sections/home/PopularBikes';
import SocialFeed from '@/components/sections/home/SocialFeed';
import TestDriveSection from '@/components/sections/home/TestDriveSection';
import WhatWeDoSection from '@/components/sections/home/whatwedo';
import React from 'react';

export const metadata = {
  title: "Royal Enfield Showroom Kunnamkulam | TagsBikez",
  description: "Visit the Royal Enfield showroom in Kunnamkulam at TagsBikez. Discover the latest Royal Enfield motorcycles, test rides, finance assistance, servicing, and genuine accessories.",
  alternates: {
    canonical: "https://tagsbikez.com/royal-enfield-showroom-kunnamkulam",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Tags Bikez",
    url: "https://tagsbikez.com/royal-enfield-showroom-kunnamkulam",
    title: "Royal Enfield Showroom Kunnamkulam | TagsBikez",
    description: "Visit the Royal Enfield showroom in Kunnamkulam at TagsBikez. Discover the latest Royal Enfield motorcycles, test rides, finance assistance, servicing, and genuine accessories.",
    images: [
      {
        url: "https://tagsbikez.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Royal Enfield Showroom Kunnamkulam | TagsBikez",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Royal Enfield Showroom Kunnamkulam | TagsBikez",
    description: "Visit the Royal Enfield showroom in Kunnamkulam at TagsBikez. Discover the latest Royal Enfield motorcycles, test rides, finance assistance, servicing, and genuine accessories.",
    images: ["https://tagsbikez.com/og-image.png"],
  },
};


const KunnamkulamPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["AutoDealer", "MotorcycleDealer", "LocalBusiness"],
            "name": "Tags Bikez Kunnamkulam",
            "url": "https://tagsbikez.com/royal-enfield-showroom-kunnamkulam",
            "telephone": "+91 7594960023",
            "email": "info.tags.tcr@gmail.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Kunnamkulam",
              "addressLocality": "Thrissur",
              "addressRegion": "Kerala",
              "addressCountry": "IN",
            },
          }),
        }}
      />
       <HeroSection />
      <div id="models">
        <PopularBikes />
      </div>
      <BikeSectionSwiper />
      <EmiCalculator/>
      <UpcomingEvents />
      <WhatWeDoSection location="Kunnamkulam" />
      <AboutSection location="Kunnamkulam" />
      <AccessoriesSection location="Kunnamkulam" />
      <FAQSection location="Kunnamkulam" />
      <div id="test-ride">
        <TestDriveSection location="Kunnamkulam" />
      </div>
      <SocialFeed />
    </>
  );
};

export default KunnamkulamPage;
