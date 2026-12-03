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
  title: "Royal Enfield Showroom Patturaikkal, Thrissur | TagsBikez",
  description: "Visit the Royal Enfield showroom in Patturaikkal, Thrissur at TagsBikez. Explore the latest bikes, book a test ride, service, finance options, and genuine accessories.",
  alternates: {
    canonical: "https://tagsbikez.com/royal-enfield-showroom-patturaikkal",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Tags Bikez",
    url: "https://tagsbikez.com/royal-enfield-showroom-patturaikkal",
    title: "Royal Enfield Showroom Patturaikkal, Thrissur | TagsBikez",
    description: "Visit the Royal Enfield showroom in Patturaikkal, Thrissur at TagsBikez. Explore the latest bikes, book a test ride, service, finance options, and genuine accessories.",
    images: [
      {
        url: "https://tagsbikez.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Royal Enfield Showroom Patturaikkal, Thrissur | TagsBikez",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Royal Enfield Showroom Patturaikkal, Thrissur | TagsBikez",
    description: "Visit the Royal Enfield showroom in Patturaikkal, Thrissur at TagsBikez. Explore the latest bikes, book a test ride, service, finance options, and genuine accessories.",
    images: ["https://tagsbikez.com/og-image.png"],
  },
};


const PatturaikkalPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["AutoDealer", "MotorcycleDealer", "LocalBusiness"],
            "name": "Tags Bikez Patturaikkal",
            "url": "https://tagsbikez.com/royal-enfield-showroom-patturaikkal",
            "telephone": "+91 7594960033",
            "email": "info.tags.ptkl@gmail.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Patturaikkal",
              "addressLocality": "Thrissur",
              "addressRegion": "Kerala",
              "postalCode": "680022",
              "addressCountry": "IN",
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 10.538669,
              "longitude": 76.21218,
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
      <WhatWeDoSection location="Patturaikkal" />
      <AboutSection location="Patturaikkal" />
      <AccessoriesSection location="Patturaikkal" />
      <FAQSection location="Patturaikkal" />
      <div id="test-ride">
        <TestDriveSection location="Patturaikkal" />
      </div>
      <SocialFeed />
    </>
  );
};

export default PatturaikkalPage;
