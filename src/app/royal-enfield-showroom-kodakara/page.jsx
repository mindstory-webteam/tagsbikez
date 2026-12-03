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
  title: "Royal Enfield Showroom Kodakara | TagsBikez",
  description: "Explore the Royal Enfield showroom in Kodakara with TagsBikez. Discover new Royal Enfield bikes, test rides, finance options, expert service, and genuine accessories.",
  alternates: {
    canonical: "https://tagsbikez.com/royal-enfield-showroom-kodakara",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Tags Bikez",
    url: "https://tagsbikez.com/royal-enfield-showroom-kodakara",
    title: "Royal Enfield Showroom Kodakara | TagsBikez",
    description: "Explore the Royal Enfield showroom in Kodakara with TagsBikez. Discover new Royal Enfield bikes, test rides, finance options, expert service, and genuine accessories.",
    images: [
      {
        url: "https://tagsbikez.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Royal Enfield Showroom Kodakara | TagsBikez",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Royal Enfield Showroom Kodakara | TagsBikez",
    description: "Explore the Royal Enfield showroom in Kodakara with TagsBikez. Discover new Royal Enfield bikes, test rides, finance options, expert service, and genuine accessories.",
    images: ["https://tagsbikez.com/og-image.png"],
  },
};


const KodakaraPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["AutoDealer", "MotorcycleDealer", "LocalBusiness"],
            "name": "Tags Bikez Kodakara",
            "url": "https://tagsbikez.com/royal-enfield-showroom-kodakara",
            "telephone": "+91 7594960033",
            "email": "info.tags.ptkl@gmail.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Kodakara",
              "addressLocality": "Thrissur",
              "addressRegion": "Kerala",
              "postalCode": "680684",
              "addressCountry": "IN",
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 10.3711,
              "longitude": 76.3087,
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
      <WhatWeDoSection location="Kodakara" />
      <AboutSection location="Kodakara" />
      <AccessoriesSection location="Kodakara" />
      <FAQSection location="Kodakara" />
      <div id="test-ride">
        <TestDriveSection location="Kodakara" />
      </div>
      <SocialFeed />
    </>
  );
};

export default KodakaraPage;
