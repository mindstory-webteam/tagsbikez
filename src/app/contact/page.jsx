import React from 'react'
import ContactSection from '@/components/sections/contact/ContactSection'

export const metadata = {
  title: "Contact Tags Bikez | Royal Enfield Dealer Kerala",
  description:
    "Get in touch with Tags Bikez for motorcycle sales, test rides, service bookings, spare parts, and customer support.",
  alternates: {
    canonical: "https://tagsbikez.com/contact",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Tags Bikez",
    url: "https://tagsbikez.com/contact",
    title: "Contact Tags Bikez | Royal Enfield Dealer Kerala",
    description:
      "Get in touch with Tags Bikez for motorcycle sales, test rides, service bookings, spare parts, and customer support.",
    images: [
      {
        url: "https://tagsbikez.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact Tags Bikez",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Tags Bikez | Royal Enfield Dealer Kerala",
    description:
      "Get in touch with Tags Bikez for motorcycle sales, test rides, service bookings, spare parts, and customer support.",
    images: ["https://tagsbikez.com/og-image.png"],
  },
};

const ContactPage = () => {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact Tags Bikez",
            "url": "https://tagsbikez.com/contact",
            "mainEntity": {
              "@type": ["AutoDealer", "MotorcycleDealer"],
              "name": "Tags Bikez",
              "url": "https://tagsbikez.com/",
              "telephone": "+91 7594960023",
              "email": "info.tags.tcr@gmail.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Kuriachira",
                "addressLocality": "Thrissur",
                "addressRegion": "Kerala",
                "postalCode": "680006",
                "addressCountry": "IN",
              },
            },
          }),
        }}
      />
      <ContactSection />
    </main>
  )
}

export default ContactPage