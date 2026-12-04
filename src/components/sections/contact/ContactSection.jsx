"use client";
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { FaFacebookF, FaXTwitter, FaLinkedinIn, FaYoutube, FaInstagram } from 'react-icons/fa6';
import { Mail, Phone, MapPin, } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { Map, MapControls, MapMarker, MarkerContent, MarkerTooltip } from "@/components/ui/map";
import { FaWhatsapp } from 'react-icons/fa';
import AnimatedBtn from '@/components/AnimatedBtn';

const locations = [
    {
    name: 'TagsBikez Kuriachira',
    place: 'Kuriachira, Thrissur',
    href: '/',
    sales: '7594960023',
    service: '7594960020',
    email: 'info.tags.tcr@gmail.com',
    mapUrl: 'https://maps.app.goo.gl/Ph4Z1EwxQajAN4Nm7',
    coords: [10.50718330732976, 76.22384026880816],
    socials: {
      whatsapp: 'https://wa.me/917594960023',
      facebook: 'https://www.facebook.com/tagsbikez',
      instagram: 'https://www.instagram.com/tagsbikez?igsh=YzNqbWZ5YnhmOWRi',
    },
  },
  {
    name: 'TagsBikez Patturaikkal',
    place: 'Patturaikkal, Thrissur',
    href: '/royal-enfield-showroom-patturaikkal',
    sales: '7594960033',
    service: '7594960068',
    email: 'info.tags.ptkl@gmail.com',
    mapUrl: 'https://maps.app.goo.gl/ynMnJUT4sSbtvYYL6',
    coords: [10.538669, 76.212180],
    socials: {
      whatsapp: 'https://wa.me/917594960033',
      facebook: 'https://www.facebook.com/tagsbikez',
      instagram: 'https://www.instagram.com/royalenfield_patturaikkal?igsh=MTgwd3p4anBxN2x3Mg==',
    },
  },
  {
    name: 'TagsBikez Irinjalakuda',
    place: 'Irinjalakuda',
    href: '/royal-enfield-showroom-irinjalakuda',
    sales: '7594951111',
    service: '7594960049',
    email: 'info.tags.irj@gmail.com',
    mapUrl: 'https://maps.app.goo.gl/28R6ne6ZkCMv2x4K6',
    coords: [10.364497972183457, 76.21893125172434],
    socials: {
      whatsapp: 'https://wa.me/917594951111',
      facebook: 'https://www.facebook.com/tagsbikez',
      instagram: 'https://www.instagram.com/royalenfield_irinjalakuda?igsh=MWVzaG1hNjZqbTA5Yw==',
    },
  },
  {
    name: 'TagsBikez Vadakkencherry',
    place: 'Vadakkencherry',
    href: '/royal-enfield-showroom-vadakkencherry',
    sales: '+917025282011',
    service: 'Coming soon',
    email: 'info.tags.vdy@gmail.com',
    mapUrl: '#',
    coords: [76.4823, 10.5928],
    socials: {
      whatsapp: 'https://wa.me/917025282011',
      facebook: 'https://www.facebook.com/tagsbikez',
      instagram: 'https://www.instagram.com/tagsbikez_vadakkencherry?igsh=NnluOW8wNjE4dHRz',
    },
  },
  {
    name: 'TagsBikez Kodakara',
    place: 'Kodakara',
    href: '/royal-enfield-showroom-kodakara',
    sales: '+917594960033',
    service: 'Coming soon',
    email: 'info.tags.ptkl@gmail.com',
    mapUrl: '#',
    coords: [76.3087, 10.3711],
    socials: {
      whatsapp: 'https://wa.me/917594960033',
      facebook: 'https://www.facebook.com/tagsbikez',
      instagram: 'https://www.instagram.com/tagsbikez_kodakara?igsh=ZWdrYWllMGxmazRz',
    },
  },
  {
    name: 'TagsBikez Chalakudy',
    place: 'Chalakudy',
    href: '/royal-enfield-showroom-chalakudy',
    sales: '7594954444',
    service: '7594960060',
    email: 'info.tags.ckdy@gmail.com',
    mapUrl: '#',
    coords: [76.3310, 10.3105],
    socials: {
      whatsapp: 'https://wa.me/917594954444',
      facebook: 'https://www.facebook.com/tagsbikez',
      instagram: 'https://www.instagram.com/tagsbikez_chalakudy/',
    },
  },
];

const socialLinks = [
  { icon: <FaFacebookF />, url: 'https://www.facebook.com/tagsbikezofficial', label: 'Facebook' },
  { icon: <FaWhatsapp />, url: 'https://wa.me/917594960023?text=Hi!%20I%20have%20an%20enquiry%20regarding%20Royal%20Enfield.', label: 'Whatsapp' },
  { icon: <FaInstagram />, url: 'https://www.instagram.com/tagsbikez?igsh=YzNqbWZ5YnhmOWRi', label: 'Instagram' },
  { icon: <FaYoutube />, url: 'https://www.youtube.com/@imfranciz', label: 'YouTube' },
];

const rsaServices = [
  { title: 'On-Spot Minor Repairs', desc: 'Technicians troubleshoot and repair minor mechanical or electrical issues right where you are stranded.' },
  { title: 'Flat Tire Assistance', desc: 'On-site help to get your tire fixed or repaired (repair costs are charged on actuals).' },
  { title: 'Fuel Delivery', desc: 'If you run out of fuel, they will deliver up to 5 liters of fuel to your location (fuel cost charged on actuals).' },
  { title: 'Battery Jump-Start', desc: 'Immediate assistance if your motorcycle battery dies.' },
  { title: 'Key Lockout Assistance', desc: 'Retrieval support, or a brand-new set of keys couriered to your address of choice if you lose or break your keys.' },
  { title: 'Towing Support', desc: 'Free towing up to 100 km to the nearest Royal Enfield authorized service center if your bike cannot be ridden.' },
  { title: 'Medical Referral', desc: 'Assistance in locating the nearest hospital or medical facility during an emergency.' },
];

function CustomDropdown({ label, placeholder, options, value, onChange, disabled }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div className="input-group" ref={ref}>
      <label>{label}</label>
      <div
        className={`cd-wrap ${open ? 'cd-open' : ''} ${disabled ? 'cd-disabled' : ''}`}
        onClick={() => !disabled && setOpen(!open)}
      >
        <span className={`cd-value ${!selected ? 'cd-placeholder' : ''}`}>
          {selected ? selected.label : placeholder}
        </span>
        <svg
          className={`cd-chevron ${open ? 'cd-chevron-up' : ''}`}
          width="12" height="8" viewBox="0 0 12 8"
          fill="none" xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M1 1l5 5 5-5" stroke="#888" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {open && (
        <div className="cd-menu">
          {options.map((opt) => (
            <div
              key={opt.value}
              className={`cd-option ${value === opt.value ? 'cd-option-active' : ''}`}
              onClick={() => { onChange(opt.value); setOpen(false); }}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const ContactSection = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    location: '',
    enquiryType: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDropdown = (field) => (val) => {
    setForm({ ...form, [field]: val });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    const phone = form.enquiryType === 'Service' ? '917594960020' : '917594960023';
    
    const textMessage = `New Contact Form Submission:
*Name:* ${form.name}
*Email:* ${form.email}
*Location:* ${form.location || 'Not Specified'}
*Enquiry Type:* ${form.enquiryType || 'General Enquiry'}
*Message:* ${form.message}`;

    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(textMessage)}`;
    
    setTimeout(() => {
      setStatus('success');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setForm({ name: '', email: '', location: '', enquiryType: '', message: '' });
      setStatus('idle');
    }, 1000);
  };

  const locationOptions = locations.map((loc) => ({
    value: loc.name,
    label: loc.name,
  }));

  const enquiryOptions = [
    { value: 'Sales', label: 'Sales' },
    { value: 'Service', label: 'Service' },
  ];

  return (
    <section className="contact-section">
      <style>{`
        .contact-section {
          background: #fff;
          color: #111;
        }

        .contact-container {
          max-width: 1300px;
          margin: 0 auto;
          padding: 80px 20px 100px 20px;
        }

        .contact-header {
          margin-bottom: 80px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 40px;
        }

        .contact-header h2 {
          font-size: 42px;
          font-weight: 400;
          line-height: 1.1;
          text-transform: uppercase;
          letter-spacing: -0.02em;
          margin: 0;
          flex: 1;
        }

        .contact-header-right {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
          text-align: left;
          max-width: 320px;
        }

    
        .contact-header p {
          font-size: 16px;
          color: #666;
          margin: 0;
          line-height: 1.6;
        }

        .contact-insta-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #111;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 10px 18px;
          border: 1px solid #e0e0e0;
          transition: all 0.3s ease;
        }

   

        .showroom-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid #e0e0e0;
          border-left: 1px solid #e0e0e0;
          margin-bottom: 80px;
        }

        .rsa-section {
          display: flex;
          border-top: 1px solid #e0e0e0;
          border-left: 1px solid #e0e0e0;
          margin-bottom: 80px;
          background: #fff;
        }

        .rsa-left {
          width: 35%;
          background: #111;
          color: #fff;
          padding: 60px 50px;
          border-right: 1px solid #e0e0e0;
          border-bottom: 1px solid #e0e0e0;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .rsa-right {
          width: 65%;
          padding: 60px 50px;
          border-right: 1px solid #e0e0e0;
          border-bottom: 1px solid #e0e0e0;
          background: #fafafa;
        }

        .rsa-services-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        .rsa-service-item {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .rsa-service-icon {
          width: 40px;
          height: 40px;
          border: 1px solid #e0e0e0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          background: #fff;
        }

        .rsa-service-text h4 {
          font-size: 16px;
          margin: 0 0 8px;
          font-weight: 700;
          color: #111;
        }

        .rsa-service-text p {
          font-size: 13px;
          color: #666;
          line-height: 1.6;
          margin: 0;
        }

        .interaction-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-top: 1px solid #e0e0e0;
          border-left: 1px solid #e0e0e0;
          background: #fafafa;
        }

        .loc-cell {
          padding: 40px;
          border-right: 1px solid #e0e0e0;
          border-bottom: 1px solid #e0e0e0;
          transition: background 0.3s;
          display: flex;
          flex-direction: column;
        }

        .loc-cell:hover { background: #f8f8f8; }

        .locations-list-header {
          padding: 30px 40px;
          border-bottom: 1px solid #e0e0e0;
        }

        .locations-list-header h3 {
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #e63020;
          margin: 0;
        }

        .locations-scroll-area {
          flex: 1;
        }

        .loc-list-item {
          padding: 40px;
          border-bottom: 1px solid #e0e0e0;
          transition: background 0.3s;
        }

        .loc-list-item:hover { background: #fcfcfc; }

        .loc-list-item .tag {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: #e63020;
          margin-bottom: 12px;
          display: block;
        }

        .loc-list-item h4 { font-size: 18px; margin: 0 0 16px; font-weight: 700; }

        .loc-details {
          font-size: 13px;
          color: #444;
          line-height: 1.8;
          margin-bottom: 20px;
        }

        .loc-details span { display: block; margin-bottom: 4px; }
        .loc-details strong { color: #111; margin-right: 8px; }

        .loc-social-row { display: flex; gap: 8px; margin-bottom: 16px; }

        .loc-social-btn {
          width: 32px;
          height: 32px;
          border: 1px solid #e0e0e0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          color: #111;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .loc-social-btn:hover { background: #111; color: #fff; border-color: #111; }
        .loc-social-btn.whatsapp:hover { background: #25D366; border-color: #25D366; color: #fff; }
        .loc-social-btn.facebook:hover { background: #1877F2; border-color: #1877F2; color: #fff; }
        .loc-social-btn.instagram:hover { background: #E1306C; border-color: #E1306C; color: #fff; }

        .loc-link {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 16px;
          border: 1px solid #111;
          color: #111;
          text-decoration: none;
          transition: all 0.3s ease;
          margin-top: auto;
          width: fit-content;
        }

        .loc-link:hover {
          background: #111;
          color: #fff;
        }

        .social-footer-cell {
          padding: 30px 40px;
          background: #fafafa;
          border-bottom: 1px solid #e0e0e0;
          border-top: 1px solid #e0e0e0;
        }

        .social-footer-cell h3 {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #888;
          margin-bottom: 16px;
        }

        .social-row { display: flex; gap: 12px; }

        .social-link {
          width: 36px;
          height: 36px;
          border: 1px solid #e0e0e0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: #111;
          transition: all 0.3s ease;
        }

        .social-link:hover { background: #111; color: #fff; border-color: #111; }

        /* ── FORM ── */
        .form-cell {
          padding: 80px 60px;
          border-right: 1px solid #e0e0e0;
          border-bottom: 1px solid #e0e0e0;
          background: #fafafa;
        }

        .input-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .input-group {
          margin-bottom: 32px;
          position: relative;
        }

        .input-group label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #888;
          margin-bottom: 8px;
        }

        .input-group input,
        .input-group textarea {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid #e0e0e0;
          padding: 12px 0;
          font-size: 16px;
          outline: none;
          transition: border-color 0.3s;
          color: #111;
        }

        .input-group input:focus,
        .input-group textarea:focus {
          border-bottom-color: #111;
        }

        /* ── CUSTOM DROPDOWN ── */
        .cd-wrap {
          position: relative;
          border-bottom: 1px solid #e0e0e0;
          padding: 12px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: border-color 0.3s;
          user-select: none;
        }

        .cd-wrap:hover,
        .cd-open {
          border-bottom-color: #111;
        }

        .cd-disabled {
          opacity: 0.5;
          cursor: not-allowed;
          pointer-events: none;
        }

        .cd-value {
          font-size: 16px;
          color: #111;
        }

        .cd-placeholder {
          color: #aaa;
        }

        .cd-chevron {
          flex-shrink: 0;
          transition: transform 0.25s ease;
        }

        .cd-chevron-up {
          transform: rotate(180deg);
        }

        /* The dropdown menu */
        .cd-menu {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          right: 0;
          background: #fff;
          border: 1px solid #e8e8e8;
          box-shadow: 0 8px 32px rgba(0,0,0,0.10);
          z-index: 100;
          max-height: 240px;
          overflow-y: auto;
          scrollbar-width: thin;
        }

        .cd-menu::-webkit-scrollbar { width: 4px; }
        .cd-menu::-webkit-scrollbar-thumb { background: #eee; }

        .cd-option {
          padding: 13px 18px;
          font-size: 14px;
          color: #333;
          cursor: pointer;
          transition: background 0.15s, color 0.15s;
          border-bottom: 1px solid #f5f5f5;
        }

        .cd-option:last-child { border-bottom: none; }

        .cd-option:hover {
          background: #fff1f0;
          color: #e63020;
        }

        /* Active / selected option highlighted in light red */
        .cd-option-active {
          background: #fff1f0;
          color: #e63020;
          font-weight: 600;
        }

        /* ── SUBMIT ── */
        .submit-btn {
          width: 100%;
          height: 64px;
          background: #e63020;
          color: #fff;
          border: none;
          font-size: 16px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          cursor: pointer;
          transition: background 0.3s;
        }

        .submit-btn:hover { background: #111; }
        .submit-btn:disabled { background: #ccc; cursor: not-allowed; }

        /* ── MAP ── */
        .map-cell {
          width: 100%;
          height: 100%;
          min-height: 600px;
          border-bottom: 1px solid #e0e0e0;
          position: relative;
        }

        .map-title-overlay {
          position: absolute;
          top: 30px;
          left: 30px;
          z-index: 10;
          background: #fff;
          padding: 20px 24px;
          border: 1px solid #e0e0e0;
        }

        .map-title-overlay h2 { font-size: 20px; margin: 0 0 8px; text-transform: uppercase; font-weight: 800; }
        .map-title-overlay p { font-size: 13px; color: #666; margin: 0; }

        .locations-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          border-left: 1px solid #e0e0e0;
          border-bottom: 1px solid #e0e0e0;
        }

        .loc-cell {
          padding: 40px;
          border-right: 1px solid #e0e0e0;
          border-bottom: 1px solid #e0e0e0;
          transition: background 0.3s;
          display: flex;
          flex-direction: column;
        }

        .loc-cell:hover { background: #f8f8f8; }

        .loc-cell .tag {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: #e63020;
          margin-bottom: 16px;
          display: block;
        }

        .loc-cell h4 { font-size: 20px; margin: 0 0 20px; font-weight: 700; }

        @media (max-width: 1024px) {
          .contact-container { padding: 60px 20px 80px 20px; }
          .showroom-grid { grid-template-columns: repeat(2, 1fr); }
          .rsa-section { flex-direction: column; }
          .rsa-left, .rsa-right { width: 100%; }
          .interaction-grid { grid-template-columns: 1fr; }
          .map-cell { border-right: 1px solid #e0e0e0; height: 500px; min-height: 500px; }
        }

        @media (max-width: 768px) {
          .contact-header { flex-direction: column; align-items: flex-start; gap: 24px; }
          .contact-header h2 { font-size: 32px; }
          .form-cell { padding: 40px 24px; }
          .showroom-grid { grid-template-columns: 1fr; }
          .rsa-services-list { grid-template-columns: 1fr; gap: 24px; }
          .rsa-left, .rsa-right { padding: 40px 24px; }
          .map-cell { height: 400px; min-height: 400px; }
          .map-title-overlay { top: 20px; left: 20px; padding: 16px; }
          .input-row { grid-template-columns: 1fr; gap: 0; }
        }

        @media (max-width: 640px) {
          .contact-container { padding: 40px 16px 60px 16px; }
          .contact-header { margin-bottom: 48px; }
          .contact-header h2 { font-size: 28px; }
          .showroom-grid { margin-bottom: 48px; }
          .rsa-section { margin-bottom: 48px; }
          .rsa-left, .rsa-right { padding: 32px 20px; }
          .loc-cell { padding: 24px; }
          .form-cell { padding: 32px 20px; }
          .input-group { margin-bottom: 24px; }
        }
      `}</style>

      <div className="contact-container">
        <header className="contact-header">
          <h2>Let&apos;s Start a<br />Conversation.</h2>
          <div className="contact-header-right">
            <p>Get in touch with our nearest showroom for sales, service, or any inquiries.</p>
          </div>
        </header>

        <div className="showroom-grid">
          {locations.map((loc, i) => (
            <div key={i} className="loc-cell">
              <span className="tag">{loc.place}</span>
              <h4>
                <Link href={loc.href} style={{ color: 'inherit', textDecoration: 'none' }}>
                  {loc.name}
                </Link>
              </h4>
              <div className="loc-details">
                <span><strong>Sales:</strong> {loc.sales}</span>
                <span><strong>Service:</strong> {loc.service}</span>
                <span><strong>Email:</strong> {loc.email}</span>
              </div>
              <div className="loc-social-row">
                {loc.socials.whatsapp && loc.socials.whatsapp !== '#' && (
                  <a href={loc.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="loc-social-btn whatsapp" aria-label="WhatsApp"><FaWhatsapp /></a>
                )}
                {loc.socials.facebook && loc.socials.facebook !== '#' && (
                  <a href={loc.socials.facebook} target="_blank" rel="noopener noreferrer" className="loc-social-btn facebook" aria-label="Facebook"><FaFacebookF /></a>
                )}
                {loc.socials.instagram && loc.socials.instagram !== '#' && (
                  <a href={loc.socials.instagram} target="_blank" rel="noopener noreferrer" className="loc-social-btn instagram" aria-label="Instagram"><FaInstagram /></a>
                )}
              </div>
              {loc.mapUrl !== '#' && (
                <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
                  <AnimatedBtn
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    bgColor="#111111"
                    hoverColor="#e63020"
                    style={{ height: '38px', minWidth: '160px', fontSize: '11px', padding: '0 16px' }}
                  >
                    View on Google Maps
                  </AnimatedBtn>
                </div>
              )}
            </div>
          ))}

        </div>

        <div className="rsa-section">
          <div className="rsa-left">
            <span className="tag" style={{ color: '#e63020', fontSize: '10px', fontWeight: '700', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px' }}>24x7 Support</span>
            <h4 style={{ color: '#fff', fontSize: '32px', fontWeight: '400', margin: '0 0 16px', textTransform: 'uppercase' }}>Roadside Assistance</h4>
            <p style={{ fontSize: '14px', color: '#aaa', lineHeight: '1.6', marginBottom: '40px' }}>
              We've got you covered in any emergency. Our dedicated roadside assistance team is available 24 hours a day.
            </p>
            <a href="tel:18002100007" className="contact-insta-link" style={{ background: '#e63020', borderColor: '#e63020', color: '#fff', flexDirection: 'column', alignItems: 'flex-start', gap: '4px', padding: '16px 24px', width: 'fit-content' }}>
              <span style={{ fontSize: '10px', color: '#fff', letterSpacing: '0.15em' }}>CALL NOW</span>
              <span style={{ fontSize: '20px', fontWeight: 'bold' }}>1800 2100 007</span>
            </a>
          </div>
          <div className="rsa-right">
            <div className="rsa-services-list">
              {rsaServices.map((s, i) => (
                <div key={i} className="rsa-service-item">
                  <div className="rsa-service-icon">
                    <span style={{ color: '#e63020', fontSize: '14px', fontWeight: 'bold' }}>0{i + 1}</span>
                  </div>
                  <div className="rsa-service-text">
                    <h4>{s.title}</h4>
                    <p>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="interaction-grid">
          {/* LEFT: FORM */}
          <div className="form-cell">
            <form onSubmit={handleSubmit}>
              <div className="input-row">
                <div className="input-group">
                  <label>Full Name</label>
                  <input type="text" name="name" placeholder="John Doe" required value={form.name} onChange={handleChange} disabled={status === 'submitting'} />
                </div>
                <div className="input-group">
                  <label>Email Address</label>
                  <input type="email" name="email" placeholder="john@example.com" required value={form.email} onChange={handleChange} disabled={status === 'submitting'} />
                </div>
              </div>

              <div className="input-row">
                <CustomDropdown
                  label="Select Showroom"
                  placeholder="Choose a location..."
                  options={locationOptions}
                  value={form.location}
                  onChange={handleDropdown('location')}
                  disabled={status === 'submitting'}
                />
                <CustomDropdown
                  label="Enquiry Type"
                  placeholder="Sales or Service?"
                  options={enquiryOptions}
                  value={form.enquiryType}
                  onChange={handleDropdown('enquiryType')}
                  disabled={status === 'submitting'}
                />
              </div>

              <div className="input-group">
                <label>Message</label>
                <textarea name="message" placeholder="Tell us more..." rows={6} required value={form.message} onChange={handleChange} disabled={status === 'submitting'} />
              </div>

              <AnimatedBtn
                type="submit"
                disabled={status === 'submitting'}
                bgColor="#e63020"
                hoverColor="#111"
                style={{ width: '100%', height: '64px', fontSize: '16px' }}
              >
                {status === 'submitting' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
              </AnimatedBtn>
            </form>
          </div>

          {/* RIGHT: MAP */}
          <div className="map-cell">
            <div className="map-title-overlay">
              <h2>Our Network</h2>
              <p>Find us on the map.</p>
            </div>
            <Map
              center={[76.22321, 10.507415]}
              zoom={10}
              scrollZoom={false}
              styles={{
                light: {
                  version: 8,
                  sources: { osm: { type: "raster", tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"], tileSize: 256, maxzoom: 19 } },
                  layers: [{ id: "osm-tiles", type: "raster", source: "osm", minzoom: 0, maxzoom: 19 }],
                },
                dark: {
                  version: 8,
                  sources: { osm: { type: "raster", tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"], tileSize: 256, maxzoom: 19 } },
                  layers: [{ id: "osm-tiles", type: "raster", source: "osm", minzoom: 0, maxzoom: 19 }],
                },
              }}
            >
              {locations
                .filter((loc) => loc.mapUrl !== '#')
                .map((loc, i) => {
                  const [lng, lat] = loc.coords[0] < 20 ? [loc.coords[1], loc.coords[0]] : [loc.coords[0], loc.coords[1]];
                  return (
                    <MapMarker key={i} longitude={lng} latitude={lat}>
                      <MarkerContent />
                      <MarkerTooltip>
                        <div style={{ padding: '10px' }}>
                          <strong>{loc.name}</strong>
                          <p style={{ fontSize: '11px', margin: '4px 0 0' }}>{loc.place}</p>
                        </div>
                      </MarkerTooltip>
                    </MapMarker>
                  );
                })}
              <MapControls />
            </Map>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;