"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ShieldCheck, Wrench, Clock,BadgeCheck } from "lucide-react";
import { img } from "@/assets/assest";
import { fetchGallery } from "@/lib/api";

const fallbackColA = [img.Himalayan, img.royalenfieldfury, img.scram1, img.ride1, img.companysectionimg];
const fallbackColB = [img.Himalayan2, img.royalenfield1, img.ride2, img.ride3, img.about_bike];

const homepageMobileImgs = [
  img.aboutpatturaikkalimg1,
  img.aboutchalakudyimg1,
  img.aboutirinjalakudaimg1,
  img.aboutkodakaraimg1,
  img.aboutvadakkencherryimg1,
  img.aboutkunnamkulamimg1,
  img.aboutthriprayarimg1,
];

const locationData = {
  Chalakudy: {
    bannerHeading: "Your Trusted Royal Enfield Partner in Chalakudy",
    bannerSub: "TagsBikez is a trusted choice for riders who want a smooth Royal Enfield buying experience in Chalakudy and nearby Thrissur areas. As a Royal Enfield dealer in Chalakudy, we help you explore motorcycles, compare models, book test rides, understand finance options, select genuine accessories, and plan your delivery. Whether you are a first-time buyer or upgrading to a new Royal Enfield, our team provides clear and friendly guidance. Visit our Royal Enfield showroom in Chalakudy and enjoy a confident buying experience.",
    features: [
      { icon: <ShieldCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Trusted Royal Enfield Showroom in Chalakudy", desc: "If you are looking for a customer-friendly Royal Enfield showroom in Chalakudy, TagsBikez is a trusted place to visit. Our team provides model guidance, test ride assistance, booking support, and clear sales consultation." },
      { icon: <BadgeCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Genuine Parts & Accessories Support", desc: "TagsBikez Chalakudy helps riders enquire about genuine Royal Enfield spare parts and accessories. We guide you in choosing the right parts and add-ons based on your bike model, safety, comfort, and riding purpose." },
      { icon: <Wrench size={20} strokeWidth={1.6} color="#e8282b" />, title: "Expert Service Guidance", desc: "For Royal Enfield service and maintenance support in Chalakudy, you can contact TagsBikez for proper guidance. Our team helps you understand service options, technical support, and trusted care through the dealership network." },
      { icon: <Clock size={20} strokeWidth={1.6} color="#e8282b" />, title: "Book a Royal Enfield Test Ride", desc: "Before booking your bike, experience the ride quality first-hand. You can book a Royal Enfield test ride in Chalakudy and understand the comfort, power, and road presence of your preferred model." },
    ],
    colA: [img.aboutchalakudyimg1, img.aboutchalakudyimg2, img.aboutchalakudyimg3, img.scram1, img.ride1],
    colB: [img.aboutchalakudyimg4, img.aboutchalakudyimg5, img.Himalayan, img.royalenfield1, img.ride2],
  },
  Irinjalakuda: {
    bannerHeading: "Discover Royal Enfield in Irinjalakuda",
    bannerSub: "TagsBikez makes the Royal Enfield experience easier and more reliable for riders in Irinjalakuda and nearby Thrissur locations. As a trusted Royal Enfield dealer in Irinjalakuda, we help you explore bikes, compare models, book test rides, understand finance options, choose genuine accessories, and plan a smooth delivery. Whether you are buying your first Royal Enfield or upgrading to a new motorcycle, our showroom team gives clear support without pressure. Visit our Royal Enfield showroom in Irinjalakuda and ride home with confidence.",
    features: [
      { icon: <ShieldCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Trusted Royal Enfield Showroom in Irinjalakuda", desc: "If you are looking for a premium Royal Enfield showroom experience in Irinjalakuda, TagsBikez is here to help. You can get model guidance, booking support, test ride assistance, and friendly sales consultation from our team." },
      { icon: <BadgeCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Genuine Parts & Accessories Support", desc: "TagsBikez Irinjalakuda helps riders enquire about genuine Royal Enfield spare parts and accessories. Our team guides you in choosing the right options based on your motorcycle model, safety, performance, and long-term use." },
      { icon: <Wrench size={20} strokeWidth={1.6} color="#e8282b" />, title: "Expert Service Guidance", desc: "For Royal Enfield service and maintenance enquiries in Irinjalakuda, you can contact TagsBikez for proper guidance. We help riders understand service support, technical care, and trusted maintenance assistance." },
      { icon: <Clock size={20} strokeWidth={1.6} color="#e8282b" />, title: "Book a Royal Enfield Test Ride", desc: "Before choosing your bike, experience the comfort, power, and riding feel firsthand. You can book a Royal Enfield test ride in Irinjalakuda and understand which model suits you best." },
    ],
    colA: [img.aboutirinjalakudaimg1, img.aboutirinjalakudaimg2, img.Himalayan, img.scram1, img.ride1],
    colB: [img.aboutirinjalakudaimg3, img.aboutirinjalakudaimg4, img.royalenfieldfury, img.Himalayan2, img.ride3],
  },
  Kodakara: {
    bannerHeading: "Royal Enfield Excellence in Kodakara",
    bannerSub: "TagsBikez is the right choice for making the premium Royal Enfield experience easier for riders in Kodakara and nearby Thrissur locations. As a trusted Royal Enfield dealer in Kodakara, we help you explore motorcycles, compare models, book test rides, understand finance options, select genuine accessories, and plan a smooth delivery. Whether you are buying your first Royal Enfield or upgrading to a new ride, our showroom team provides clear guidance without pressure. Visit our Royal Enfield Showroom in Kodakara and ride with confidence.",
    features: [
      { icon: <ShieldCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Trusted Royal Enfield Showroom in Kodakara", desc: "If local riders are looking for a premium Royal Enfield showroom experience, they can visit TagsBikez Kodakara. Here, you will get model guidance, booking support, test ride assistance, and customer-friendly sales consultation." },
      { icon: <BadgeCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Genuine Parts & Accessories Support", desc: "Genuine Royal Enfield spare parts and accessories guidance is available here to help you maintain your motorcycle reliably. Our team helps Kodakara riders choose the right parts by considering safety, performance, and long-term value." },
      { icon: <Wrench size={20} strokeWidth={1.6} color="#e8282b" />, title: "Expert Service Guidance", desc: "If you need help with Royal Enfield maintenance or service enquiries, you can contact TagsBikez Kodakara. We help you get proper service support, technical guidance, and trusted care through the dealership network." },
      { icon: <Clock size={20} strokeWidth={1.6} color="#e8282b" />, title: "Book a Royal Enfield Test Ride", desc: "Before making a decision, experience the comfort, road presence, and riding feel of your preferred model. By booking a Royal Enfield test ride in Kodakara, you can experience the bike first-hand." },
    ],
    colA: [img.aboutkodakaraimg1, img.aboutkodakaraimg2, img.scram1, img.Himalayan2, img.ride1],
    colB: [img.aboutkodakaraimg3, img.aboutkodakaraimg4, img.Himalayan, img.royalenfield1, img.ride2],
  },

  Patturaikkal: {
    bannerHeading: "Your Royal Enfield Destination in Patturaikkal",
    bannerSub: "TagsBikez makes the Royal Enfield experience easier for riders in Patturaikkal, Thrissur city, and nearby locations. As a trusted Royal Enfield dealer in Patturaikkal, we help you explore motorcycles, compare models, book test rides, understand finance options, choose genuine accessories, and plan a smooth delivery. Whether you are buying your first Royal Enfield or upgrading to a new motorcycle, our showroom team provides clear guidance without pressure. Visit our Royal Enfield showroom in Patturaikkal and ride with confidence.",
    features: [
      { icon: <ShieldCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Trusted Royal Enfield Showroom in Patturaikkal", desc: "If you are looking for a customer-friendly Royal Enfield showroom in Patturaikkal, TagsBikez is here to help. You can get model guidance, booking support, test ride assistance, and clear sales consultation." },
      { icon: <BadgeCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Genuine Parts & Accessories Support", desc: "TagsBikez Patturaikkal helps riders enquire about genuine Royal Enfield spare parts and accessories. Our team helps you choose the right parts and add-ons based on your bike model, safety, comfort, and long-term use." },
      { icon: <Wrench size={20} strokeWidth={1.6} color="#e8282b" />, title: "Expert Service Guidance", desc: "For Royal Enfield service and maintenance enquiries in Patturaikkal, you can contact TagsBikez for proper guidance. We help riders understand service support, technical care, and trusted maintenance assistance." },
      { icon: <Clock size={20} strokeWidth={1.6} color="#e8282b" />, title: "Book a Royal Enfield Test Ride", desc: "Before booking your bike, experience the comfort and riding feel firsthand. You can book a Royal Enfield test ride in Patturaikkal and understand which model suits your riding style best." },
    ],
    colA: [img.aboutpatturaikkalimg1, img.aboutpatturaikkalimg2, img.Himalayan, img.scram1, img.ride1],
    colB: [img.aboutpatturaikkalimg3, img.aboutpatturaikkalimg4, img.royalenfield1, img.Himalayan2, img.ride2],
  },
  Vadakkencherry: {
    bannerHeading: "TagsBikez Vadakkencherry Showroom",
    bannerSub: "TagsBikez makes the Royal Enfield buying experience easier for riders in Vadakkencherry and nearby locations. As a trusted Royal Enfield dealer in Vadakkencherry, we help you explore motorcycles, compare models, book test rides, understand finance options, choose genuine accessories, and plan a smooth delivery. Whether you are purchasing your first Royal Enfield or upgrading to a new model, our showroom team gives clear guidance without pressure. Visit our Royal Enfield showroom in Vadakkencherry and ride with confidence.",
    features: [
      { icon: <ShieldCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Trusted Royal Enfield Showroom in Vadakkencherry", desc: "If you are looking for a reliable Royal Enfield showroom experience in Vadakkencherry, TagsBikez is here to support you. Our team provides model guidance, booking support, test ride assistance, and friendly consultation." },
      { icon: <BadgeCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Genuine Parts & Accessories Support", desc: "TagsBikez Vadakkencherry helps riders enquire about genuine Royal Enfield spare parts and accessories. Our team guides you in choosing the right parts by considering your bike model, safety, comfort, and long-term performance." },
      { icon: <Wrench size={20} strokeWidth={1.6} color="#e8282b" />, title: "Expert Service Guidance", desc: "For Royal Enfield maintenance or service enquiries in Vadakkencherry, you can contact TagsBikez for proper support. We help you understand service guidance, technical care, and trusted maintenance assistance." },
      { icon: <Clock size={20} strokeWidth={1.6} color="#e8282b" />, title: "Book a Royal Enfield Test Ride", desc: "A test ride helps you understand the real riding feel of your preferred motorcycle. You can book a Royal Enfield test ride in Vadakkencherry and experience the comfort, power, and road presence first-hand." },
    ],
    colA: [img.aboutvadakkencherryimg1, img.aboutvadakkencherryimg2, img.Himalayan, img.scram1, img.ride2],
    colB: [img.aboutvadakkencherryimg3, img.aboutvadakkencherryimg4, img.royalenfieldfury, img.Himalayan2, img.ride1],
  },
  Kunnamkulam: {
    bannerHeading: "Discover Royal Enfield in Kunnamkulam",
    bannerSub: "TagsBikez is a trusted choice for riders who want a better Royal Enfield experience in Kunnamkulam and nearby Thrissur locations. As a Royal Enfield dealer in Kunnamkulam, we help you explore motorcycles, compare models, book test rides, understand finance options, select genuine accessories, and plan a smooth delivery. Whether you are buying your first Royal Enfield or upgrading to a new ride, our showroom team provides clear guidance without pressure. Visit our Royal Enfield showroom in Kunnamkulam and ride with confidence.",
    features: [
      { icon: <ShieldCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Trusted Royal Enfield Showroom in Kunnamkulam", desc: "If you are looking for a premium Royal Enfield showroom experience in Kunnamkulam, TagsBikez is ready to help. You can get model guidance, booking support, test ride assistance, and customer-friendly consultation." },
      { icon: <BadgeCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Genuine Parts & Accessories Support", desc: "TagsBikez Kunnamkulam helps riders enquire about genuine Royal Enfield spare parts and accessories. Our team supports you in choosing parts and add-ons based on safety, comfort, performance, and long-term value." },
      { icon: <Wrench size={20} strokeWidth={1.6} color="#e8282b" />, title: "Expert Service Guidance", desc: "For Royal Enfield maintenance or service enquiries in Kunnamkulam, you can contact TagsBikez for proper guidance. We help riders get clear service support, technical care, and trusted maintenance assistance." },
      { icon: <Clock size={20} strokeWidth={1.6} color="#e8282b" />, title: "Book a Royal Enfield Test Ride", desc: "Before making your final decision, experience your preferred bike first-hand. You can book a Royal Enfield test ride in Kunnamkulam and understand the comfort, road presence, and riding feel of the model." },
    ],
    colA: [img.aboutkunnamkulamimg1, img.aboutkunnamkulamimg2, img.royalenfieldfury, img.Himalayan2, img.ride1],
    colB: [img.aboutkunnamkulamimg3, img.aboutkunnamkulamimg4, img.Himalayan, img.scram1, img.ride3],
  },
  Thriprayar: {
    bannerHeading: "Your Trusted Royal Enfield Partner in Thriprayar",
    bannerSub: "TagsBikez Thriprayar makes the Royal Enfield experience easier for riders in Thriprayar and nearby Thrissur locations. As a trusted Royal Enfield dealer in Thriprayar, we help you explore motorcycles, compare models, book test rides, check finance options, choose genuine accessories, and plan a smooth delivery. Whether you are buying your first Royal Enfield or moving to a new model, our showroom team gives clear information without pressure. Visit our Royal Enfield showroom in Thriprayar and start your ride with confidence.",
    features: [
      { icon: <ShieldCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Authorised Thriprayar Dealer", desc: "TagsBikez Thriprayar gives riders a trusted Royal Enfield showroom experience with model guidance, booking support, test ride assistance, and customer-friendly consultation." },
      { icon: <BadgeCheck size={20} strokeWidth={1.6} color="#e8282b" />, title: "Genuine Spares & Accessories", desc: "Maintain and personalize your Royal Enfield with genuine spare parts and accessories support. Our Thriprayar team helps you choose the right options based on your bike model and riding needs." },
      { icon: <Wrench size={20} strokeWidth={1.6} color="#e8282b" />, title: "Factory-Trained Technicians", desc: "For Royal Enfield service and maintenance enquiries in Thriprayar, our team helps you get proper support, technical guidance, and trusted care." },
      { icon: <Clock size={20} strokeWidth={1.6} color="#e8282b" />, title: "Seamless Test Rides", desc: "Before booking your bike, experience the ride firsthand. You can book a Royal Enfield test ride in Thriprayar and understand the comfort, power, and road feel of your preferred model." },
    ],
    colA: [img.aboutthriprayarimg1, img.aboutthriprayarimg2, img.ride1, img.scram1, img.Himalayan],
    colB: [img.aboutthriprayarimg3, img.aboutthriprayarimg4, img.ride2, img.royalenfield1, img.Himalayan2],
  }
};

const getFeatures = (location = "Thrissur") => {
  if (locationData[location]) return locationData[location].features;
  return [
    {
      icon: <ShieldCheck size={20} strokeWidth={1.6} color="#e8282b" />,
      title: "Authorised RE Dealer",
      desc: `Official Royal Enfield dealership in ${location} certified, trusted, and factory-backed since day one.`,
    },
    {
      icon: <BadgeCheck size={20} strokeWidth={1.6} color="#e8282b" />,
      title: "Genuine Parts & Service",
      desc: "Every service uses 100% genuine Royal Enfield parts. Your motorcycle deserves nothing less.",
    },
    {
      icon: <Wrench size={20} strokeWidth={1.6} color="#e8282b" />,
      title: "Expert Technicians",
      desc: "Our RE-certified technicians are trained directly at Royal Enfield service academies.",
    },
    {
      icon: <Clock size={20} strokeWidth={1.6} color="#e8282b" />,
      title: "Easy Test Rides",
      desc: `Walk in, pick your model, and ride. Hassle-free test rides available every day at our ${location} showroom.`,
    },
  ];
};

const uniqueImageAltMap = new Map([
  // Fallback / Desktop Col A & B
  [img.Himalayan, "Royal Enfield Himalayan 450 Kamet White adventure motorcycle parked at Tags Bikez showroom"],
  [img.scram1, "Royal Enfield Scram 440 scrambler motorcycle in Skyline Blue on display at Tags Bikez showroom"],
  [img.royalenfieldfury, "Royal Enfield heritage classic motorcycle showcase at Tags Bikez Thrissur main branch"],
  [img.ride1, "Tags Bikez Sunday morning riders club convoy touring on Kerala highway"],
  [img.companysectionimg, "Tags Bikez authorized service station and certified technician inspection bay in Thrissur"],
  [img.Himalayan2, "Royal Enfield Himalayan 450 expedition ready with touring luggage in Western Ghats trail"],
  [img.royalenfield1, "Royal Enfield Continental GT 650 British Racing Green cafe racer on showroom display"],
  [img.ride2, "Community riders group convoy passing through scenic coastal route in Kerala"],
  [img.ride3, "Weekend rider brotherhood gathering and safety briefing organized by Tags Bikez dealership"],
  [img.about_bike, "Royal Enfield custom build showcase featuring genuine accessories at Tags Bikez Thrissur"],

  // Branch Showroom Photos (Mobile strip on homepage & branch pages)
  [img.aboutpatturaikkalimg1, "Tags Bikez flagship Royal Enfield showroom entrance in Patturaikkal Thrissur"],
  [img.aboutpatturaikkalimg2, "Royal Enfield Interceptor 650 and Super Meteor 650 premium twins at Patturaikkal branch"],
  [img.aboutpatturaikkalimg3, "Rider apparel zone featuring Royal Enfield jackets, helmets, and boots at Patturaikkal"],
  [img.aboutpatturaikkalimg4, "State-of-the-art service workshop with certified technicians at Tags Bikez Patturaikkal"],

  [img.aboutchalakudyimg1, "Royal Enfield showroom front entrance and new model delivery area at Tags Bikez Chalakudy"],
  [img.aboutchalakudyimg2, "Customer motorcycle key handover celebration at Tags Bikez Chalakudy branch"],
  [img.aboutchalakudyimg3, "Royal Enfield Classic 350 and Bullet 350 showroom floor display in Chalakudy"],
  [img.aboutchalakudyimg4, "Authorized Royal Enfield genuine accessories and protective gear counter in Chalakudy"],
  [img.aboutchalakudyimg5, "Tags Bikez Chalakudy service reception and express maintenance bay"],

  [img.aboutirinjalakudaimg1, "Tags Bikez Royal Enfield dealership showroom exterior and customer parking in Irinjalakuda"],
  [img.aboutirinjalakudaimg2, "Royal Enfield Hunter 350 and Meteor 350 on display at Irinjalakuda branch"],
  [img.aboutirinjalakudaimg3, "Customer sales consultation and motorcycle finance enquiry desk in Irinjalakuda"],
  [img.aboutirinjalakudaimg4, "Genuine Royal Enfield spare parts stock and service workstation at Irinjalakuda"],

  [img.aboutkodakaraimg1, "Tags Bikez Kodakara Royal Enfield showroom along Thrissur National Highway corridor"],
  [img.aboutkodakaraimg2, "Royal Enfield Himalayan 450 and Guerrilla 450 adventure display at Kodakara branch"],
  [img.aboutkodakaraimg3, "Air-conditioned customer waiting lounge and test ride desk at Tags Bikez Kodakara"],
  [img.aboutkodakaraimg4, "Factory-trained service team conducting pre-delivery inspection at Kodakara showroom"],

  [img.aboutvadakkencherryimg1, "Tags Bikez Royal Enfield dealership building and showroom entrance in Vadakkencherry"],
  [img.aboutvadakkencherryimg2, "Full lineup of Royal Enfield 350cc roadsters on display at Vadakkencherry branch"],
  [img.aboutvadakkencherryimg3, "Customer test ride orientation for Royal Enfield Hunter 350 at Vadakkencherry"],
  [img.aboutvadakkencherryimg4, "Authorized Royal Enfield quick maintenance and periodic service bay in Vadakkencherry"],

  [img.aboutkunnamkulamimg1, "Tags Bikez Royal Enfield dealership showroom floor in Kunnamkulam"],
  [img.aboutkunnamkulamimg2, "Royal Enfield Classic 350 Medallion Bronze customer delivery in Kunnamkulam"],
  [img.aboutkunnamkulamimg3, "New motorcycle display section featuring Royal Enfield roadsters at Kunnamkulam branch"],
  [img.aboutkunnamkulamimg4, "Periodic maintenance and oil service bay at Tags Bikez Kunnamkulam"],

  [img.aboutthriprayarimg1, "Tags Bikez Royal Enfield coastal showroom building in Thriprayar"],
  [img.aboutthriprayarimg2, "Royal Enfield Goan Classic 350 and Bullet lineup at Thriprayar showroom floor"],
  [img.aboutthriprayarimg3, "Customer service assistance and genuine rider accessories counter in Thriprayar"],
  [img.aboutthriprayarimg4, "Certified technician tuning Royal Enfield motorcycle engine at Thriprayar workshop"],
]);

const branchModels = [
  "Royal Enfield Himalayan 450",
  "Royal Enfield Hunter 350",
  "Royal Enfield Classic 350",
  "Royal Enfield Bullet 350",
  "Royal Enfield Continental GT 650",
  "Royal Enfield Interceptor 650",
  "Royal Enfield Super Meteor 650",
  "Royal Enfield Guerrilla 450",
  "Royal Enfield Scram 440",
  "Royal Enfield Shotgun 650",
];

function getAboutImageAlt(src, index, location = "Thrissur") {
  // First, check explicit image object or static asset in map
  if (uniqueImageAltMap.has(src)) {
    return uniqueImageAltMap.get(src);
  }
  for (const [key, alt] of uniqueImageAltMap.entries()) {
    if (key?.src && src === key.src) return alt;
    if (typeof src === "string" && key?.src && src.includes(key.src.split(".")[0])) return alt;
  }

  // Fallback for dynamic/API images
  const branchName = location || "Thrissur";
  const raw = typeof src === "string" ? src : (src?.src || "");
  const lower = raw.toLowerCase();

  const actions = [
    "on showroom display",
    "customer delivery moment",
    "ready for test ride",
    "at service inspection bay",
    "accessories and styling showcase",
    "riders community meetup",
    "vintage heritage presentation",
    "adventure tourer highlight",
  ];
  const action = actions[index % actions.length];

  let model = "";
  if (lower.includes("himalayan2")) model = "Royal Enfield Himalayan 450 Rally";
  else if (lower.includes("himalayan")) model = "Royal Enfield Himalayan 450";
  else if (lower.includes("hunter")) model = "Royal Enfield Hunter 350";
  else if (lower.includes("classic")) model = "Royal Enfield Classic 350";
  else if (lower.includes("bullet")) model = "Royal Enfield Bullet 350";
  else if (lower.includes("continental")) model = "Royal Enfield Continental GT 650";
  else if (lower.includes("interceptor")) model = "Royal Enfield Interceptor 650";
  else if (lower.includes("meteor")) model = "Royal Enfield Super Meteor 650";
  else if (lower.includes("scram")) model = "Royal Enfield Scram 440";
  else if (lower.includes("guerrilla")) model = "Royal Enfield Guerrilla 450";

  if (!model) {
    model = branchModels[index % branchModels.length];
  }

  return `${model} ${action} at Tags Bikez ${branchName} showroom`;
}

export default function AboutSection({ 
  location = "Thrissur",
  customFeatures,
  bannerHeading,
  bannerSub,
  customColA,
  customColB,
  customMobileImgs
}) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const locInfo = locationData[location] || {};
  const features = customFeatures || locInfo.features || getFeatures(location);
  const sectionRef = useRef(null);
  const colARef = useRef(null);
  const colBRef = useRef(null);
  const scrollStripRef = useRef(null);

  const branchColA = (customColA || locInfo.colA || fallbackColA).filter(Boolean);
  const branchColB = (customColB || locInfo.colB || fallbackColB).filter(Boolean);
  const branchAllImgs = (customMobileImgs || (isHomePage ? homepageMobileImgs : Array.from(new Set([...branchColA, ...branchColB])))).filter(Boolean);

  const finalBannerHeading = bannerHeading || locInfo.bannerHeading || <>Your Trusted Royal Enfield<br />Showroom.</>;
  const finalBannerSub = bannerSub || locInfo.bannerSub || `TagsBikez is ${location}'s authorised Royal Enfield dealership offering the full 2026 lineup and expert servicing.`;

  const [galleryImages, setGalleryImages] = useState(null);

  const colA = galleryImages?.colA || branchColA;
  const colB = galleryImages?.colB || branchColB;
  const allImgs = galleryImages?.allImgs || branchAllImgs;

  useEffect(() => {
    if (customColA || customColB || locInfo.colA || locInfo.colB) return;
    async function loadGalleryData() {
      try {
        const data = await fetchGallery();
        if (data && data.length >= 4) {
          const a = [];
          const b = [];
          const seen = new Set();
          data.forEach((item, idx) => {
            const imgSrc = item.src || item.image_url;
            if (imgSrc && !seen.has(imgSrc)) {
              seen.add(imgSrc);
              if (idx % 2 === 0) {
                a.push(imgSrc);
              } else {
                b.push(imgSrc);
              }
            }
          });
          if (a.length > 0 && b.length > 0) {
            setGalleryImages({
              colA: a.slice(0, 6),
              colB: b.slice(0, 6),
              allImgs: [...a.slice(0, 6), ...b.slice(0, 6)],
            });
          }
        }
      } catch (error) {
        console.warn("AboutSection loadGalleryData failed, using fallback:", error);
      }
    }
    loadGalleryData();
  }, [customColA, customColB, locInfo.colA, locInfo.colB]);

  useEffect(() => {
    let ctx;
    const init = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 1101px)", () => {
          gsap.to(colARef.current, {
            y: -140,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.4,
            },
          });
          gsap.to(colBRef.current, {
            y: 140,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.4,
            },
          });
        });

        mm.add("(max-width: 1100px)", () => {
          const strip = scrollStripRef.current;
          if (!strip) return;

          gsap.to(strip, {
            x: () => -(strip.scrollWidth / 2),
            ease: "none",
            duration: 18,
            repeat: -1,
            modifiers: {
              x: gsap.utils.unitize(x => parseFloat(x) % (strip.scrollWidth / 2)),
            },
          });
        });
      }, sectionRef);
    };

    init();
    return () => { if (ctx) ctx.revert(); };
  }, [colA, colB]);

  return (
    <section ref={sectionRef} className="as-root">
      <style>{`
        .as-root {
          background: #fff;
          width: 100%;
          padding: ${isHomePage ? '80px' : '0px'} 0 0px 0px;
        }

        .as-container {
          max-width: 1450px;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        /*  FEATURES GRID  */
        .as-features {
          width: 100%;
          margin-bottom: 80px;
          border-top: 1px solid #e0e0e0;
          border-left: 1px solid #e0e0e0;
        }

        .as-feat-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }

        .as-feat-card {
          border-right: 1px solid #e0e0e0;
          border-bottom: 1px solid #e0e0e0;
          display: flex;
          flex-direction: column;
          background: #fff;
          transition: background 0.18s;
        }

        .as-feat-card:hover { background: #fafafa; }

        .as-feat-icon-wrap {
          width: 100%;
          padding: 36px 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
          border-bottom: 1px solid #e0e0e0;
        }

        .as-feat-icon-circle {
          width: 56px;
          height: 56px;
          border: 1.5px solid #e8282b;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(232,40,43,0.04);
        }

        .as-feat-info {
          padding: 24px 20px;
          display: flex;
          align-items: center;
          text-align: justify;
          flex-direction: column;
        }

        .as-feat-name {
          font-size: 14px;
          font-weight: 700;
          color: #111;
          margin: 0 0 6px 0;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        .as-feat-desc {
          font-size: 12.5px;
          color: #666;
          line-height: 1.6;
          margin: 0;
        }

        /*  BANNER  */
        .as-banner {
          background: #1a1a1a;
          border-radius: 12px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 600px;
          height: 500px;
        }

        .as-banner-left {
          padding: 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .as-banner-heading {
          font-size: 42px;
          font-weight: 400;
          text-transform: uppercase;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 20px;
        }

        .as-banner-sub {
          font-size: 15px;
          color: rgba(255,255,255,0.5);
          line-height: 1.7;
          margin-bottom: 32px;
          max-width: 750px;
        }

        .as-info-pills {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .as-pill {
          border: 1px solid rgba(255,255,255,0.1);
          padding: 8px 16px;
          font-size: 12px;
          color: #fff;
        }

        .as-pill-insta {
        display: flex;
        align-items: center;
        gap: 6px;
        text-decoration: none;
        color: #fff;
        transition: border-color 0.18s, background 0.18s;
        }
        
        .as-pill-insta:hover {
          border-color: rgba(220, 39, 67, 0.5);
          background: rgba(220, 39, 67, 0.08);
        }

        /*  DESKTOP image columns  */
        .as-banner-right {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          padding: 10px;
          overflow: hidden;
          background: #111;
        }

        .as-img-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
          will-change: transform;
        }

        .as-img-box {
          height: 280px;
          border-radius: 6px;
          overflow: hidden;
          flex-shrink: 0;
        }

        .as-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /*  MOBILE horizontal scroll strip  */
        .as-mobile-img-section {
          display: none;
          background: #111;
          border-radius: 0 0 12px 12px;
          overflow: hidden;
          padding: 16px 0;
        }

        .as-scroll-viewport {
          overflow: hidden;
          width: 100%;
        }

        .as-scroll-strip {
          display: flex;
          gap: 12px;
          width: max-content;
          will-change: transform;
        }

        .as-scroll-img {
          width: 200px;
          height: 140px;
          border-radius: 8px;
          overflow: hidden;
          flex-shrink: 0;
        }

        .as-scroll-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* fade edges */
        .as-scroll-viewport::before,
        .as-scroll-viewport::after {
          content: "";
          position: absolute;
          top: 0; bottom: 0;
          width: 40px;
          z-index: 2;
          pointer-events: none;
        }
        .as-scroll-viewport { position: relative; }
        .as-scroll-viewport::before { left: 0; background: linear-gradient(to right, #111, transparent); }
        .as-scroll-viewport::after  { right: 0; background: linear-gradient(to left,  #111, transparent); }

        /*  BREAKPOINTS  */
        @media (max-width: 1100px) {
          .as-root { padding-top: 0px; }
          .as-banner {
            grid-template-columns: 1fr;
            height: auto;
            border-radius: 12px 12px 0 0;
          }
          .as-banner-right { display: none; }           
          .as-mobile-img-section { display: block; }   
        }

        @media (max-width: 960px) {
          .as-feat-grid { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 560px) {
          .as-feat-grid { grid-template-columns: 1fr; }
          .as-banner-left { padding: 36px 20px; }
          .as-scroll-img { width: 160px; height: 110px; }
          .as-root{
           padding-bottom:60px;  
          }
        }
      `}</style>

      <div className="as-container">
        {/* Features Grid */}
        <div className="as-features">
          <div className="as-feat-grid">
            {features.map((f, i) => (
              <div className="as-feat-card" key={i}>
                <div className="as-feat-icon-wrap">
                  <div className="as-feat-icon-circle">{f.icon}</div>
                </div>
                <div className="as-feat-info">
                  <p className="as-feat-name">{f.title}</p>
                  <p className="as-feat-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/*  BANNER  */}
        <div className="as-banner">
          <div className="as-banner-left">
            <h3 className="as-banner-heading">
              {finalBannerHeading}
            </h3>
            <p className="as-banner-sub">
              {finalBannerSub}
            </p>

            <div className="as-info-pills">
              <div className="as-pill">2026 Models</div>
              <div className="as-pill">Genuine Accessories</div>
              <div className="as-pill">Easy EMI</div>
              <a
                href="https://www.instagram.com/royalenfield.reown?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="as-pill as-pill-insta"
                aria-label="Visit tagsrides on Instagram for Pre-Owned Vehicles"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
                  <defs>
                    <linearGradient id="ig-grad-pill" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f09433" />
                      <stop offset="25%" stopColor="#e6683c" />
                      <stop offset="50%" stopColor="#dc2743" />
                      <stop offset="75%" stopColor="#cc2366" />
                      <stop offset="100%" stopColor="#bc1888" />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="url(#ig-grad-pill)" strokeWidth="1.8" fill="none" />
                  <circle cx="12" cy="12" r="4.5" stroke="url(#ig-grad-pill)" strokeWidth="1.8" fill="none" />
                  <circle cx="17.5" cy="6.5" r="1" fill="url(#ig-grad-pill)" />
                </svg>
                Pre-Owned Vehicles
              </a>
            </div>



          </div>

          {/* Desktop: two parallax columns */}
          <div className="as-banner-right">
            <div className="as-img-col" ref={colARef}>
              {colA.map((src, i) => (
                <div className="as-img-box" key={`a-${i}`}>
                  <img
                    src={src?.src || src}
                    alt={getAboutImageAlt(src, i, location)}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <div className="as-img-col" ref={colBRef} style={{ marginTop: "-120px" }}>
              {colB.map((src, i) => (
                <div className="as-img-box" key={`b-${i}`}>
                  <img
                    src={src?.src || src}
                    alt={getAboutImageAlt(src, i + colA.length, location)}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="as-mobile-img-section">
          <div className="as-scroll-viewport">
            <div className="as-scroll-strip" ref={scrollStripRef}>
              {allImgs.map((src, i) => (
                <div className="as-scroll-img" key={`m-real-${i}`}>
                  <img
                    src={src?.src || src}
                    alt={getAboutImageAlt(src, i, location)}
                    loading="lazy"
                  />
                </div>
              ))}
              {/* Animation duplicate clone - marked decorative for screen readers and SEO crawlers */}
              {allImgs.map((src, i) => (
                <div className="as-scroll-img" key={`m-clone-${i}`} aria-hidden="true">
                  <img
                    src={src?.src || src}
                    alt=""
                    role="presentation"
                    aria-hidden="true"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}