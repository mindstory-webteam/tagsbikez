"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { Download, MessageSquare } from 'lucide-react';
import CircularText from '@/components/ui/CircularText';

const BikeDetailView = ({ bike }) => {
  const [selectedColor, setSelectedColor] = useState(
    bike.colors && bike.colors.length > 0 ? bike.colors[0] : { name: 'Standard', image: bike.image }
  );

  if (!bike) return null;

  const displayName = bike.name
    ? bike.name
        .split(' ')
        .map((w) => {
          const u = w.toUpperCase();
          if (u === 'GT') return u;
          return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
        })
        .join(' ')
    : 'Hunter 350';

  const waEmiLink = `https://wa.me/917594960023?text=${encodeURIComponent(`I'm interested in the ${displayName}`)}`;
  const waEnquireLink = `https://wa.me/917594960023?text=${encodeURIComponent(`I'm interested in the ${displayName}${selectedColor?.name ? ` in ${selectedColor.name}` : ''}`)}`;

  return (
    <div className="bdv-root">
      <style>{`
        .bdv-root {
          padding: 30px 60px 30px 60px;
          background: #fff;
        }

        .bdv-inner {
          max-width: 1425px;
          margin: 0 auto;
          padding: 80px 0 80px 40px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: stretch;
        }

        .bdv-img-side {
          position: relative;
          background: #f8f8f8;
          border: 1px solid #eee;
          overflow: hidden;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding: 40px;
          height: 500px;
        }

        .bdv-img {
          object-fit: contain !important;
          transition: all 0.5s ease;
        }

        /*  CONTENT SIDE  */
        .bdv-content-side {
          width: 100%;
          display: flex;
          flex-direction: column;
          border: 1px solid #e0e0e0;
          background: #fff;
          height: 500px;
          overflow: hidden;
        }

        .bdv-text-wrap {
          padding: 30px 60px;
          border-bottom: 1px solid #e0e0e0;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }

        .bdv-title {
          font-size: 32px;
          font-weight: 400;
          color: #111;
          margin-bottom: 8px;
          text-transform: uppercase;
          line-height: 1.1;
        }

        .bdv-price-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          flex-wrap: wrap;
        }

        .bdv-price {
          font-family: var(--font-oswald), sans-serif;
          font-size: 26px;
          color: #f51b24;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .bdv-emi-tag {
          font-size: 11px;
          font-weight: 700;
          color: #fff;
          background: red;
          border: 1px solid #fecdd3;
          padding: 3px 8px;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: inline-flex;
          align-items: center;
        }

        .bdv-desc {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .bdv-emi-circle-btn {
          text-decoration: none;
          cursor: pointer;
          position: absolute;
          top: 10px;
          right: 10px;
          width: 110px;
          height: 110px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
          border: 1.5px solid #f51b24;
          border-radius: 50%;
          color: #f51b24;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          z-index: 10;
        }

        .bdv-emi-circle-price {
          position: relative;
          z-index: 2;
          font-size: 13px;
          font-weight: bold;
          text-align: center;
          line-height: 1.2;
        }

        /* COLORS */
        .bdv-colors-wrap {
          margin-top: 20px;
        }

        .bdv-colors-label {
          font-size: 11px;
          font-weight: 700;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          display: block;
          margin-bottom: 15px;
        }

        .bdv-colors-grid {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .bdv-color-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid #eee;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 2px;
          background-clip: content-box;
          position: relative;
        }

        .bdv-color-btn:hover {
          transform: scale(1.1);
        }

        .bdv-color-btn.active {
          border-color: #f51b24;
          transform: scale(1.1);
        }

        .bdv-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
        }

        .bdv-stat-item {
          padding: 20px 10px;
          border-bottom: 1px solid #e0e0e0;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .bdv-stat-item:not(:last-child) {
          border-right: 1px solid #e0e0e0;
        }

        .bdv-stat-val {
          font-size: 18px;
          font-weight: 700;
          color: #111;
        }

        .bdv-stat-label {
          font-size: 10px;
          font-weight: 700;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        /* ── FOOTER / BUTTONS ── */
        .bdv-footer {
          padding: 30px 60px;
          background: #fafafa;
          display: flex;
          gap: 20px;
        }

        /* Animated button base */
        .bdv-anim-btn {
          flex: 1;
          height: 48px;
          color: #fff;
          padding: 0 20px;
          font-weight: 700;
          font-size: 11px;
          letter-spacing: 0.1em;
          background: var(--btn-bg);
          cursor: pointer;
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          white-space: nowrap;
          outline: none;
          border: none;
          box-sizing: border-box;
          text-transform: uppercase;
          overflow: hidden;
          text-decoration: none;
          vertical-align: middle;
        }

        .bdv-anim-btn:not(:disabled):active {
          transform: translateY(2px);
        }

        .bdv-anim-btn-icon {
          z-index: 1;
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
        }

        .bdv-anim-btn-track {
          position: relative;
          display: flex;
          flex-direction: column;
          height: 1em;
          overflow: hidden;
          line-height: 1;
          z-index: 1;
        }

        .bdv-anim-btn-label {
          display: block;
          transition: transform 0.38s cubic-bezier(0.4, 0, 0.2, 1),
                      opacity 0.38s ease;
          will-change: transform;
        }

        .bdv-anim-btn-clone {
          position: absolute;
          top: 0;
          left: 0;
          transform: translateX(110%);
          opacity: 0;
          transition: transform 0.38s cubic-bezier(0.4, 0, 0.2, 1),
                      opacity 0.38s ease;
          will-change: transform;
          white-space: nowrap;
        }

        .bdv-anim-btn:hover .bdv-anim-btn-label {
          transform: translateX(-110%);
          opacity: 0;
        }

        .bdv-anim-btn:hover .bdv-anim-btn-clone {
          transform: translateX(0);
          opacity: 1;
        }

        .bdv-anim-btn::after {
          position: absolute;
          content: "";
          width: 100%;
          height: 0;
          bottom: 0;
          left: 0;
          z-index: 0;
          background: var(--btn-hover);
          transition: height 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .bdv-anim-btn:hover::after {
          height: 100%;
        }

        .bdv-anim-btn-primary {
          --btn-bg: #111;
          --btn-hover: #f51b24;
        }

        .bdv-anim-btn-secondary {
          --btn-bg: transparent;
          --btn-hover: #111;
          color: #111;
          border: 1px solid #111;
        }

        .bdv-anim-btn-secondary:hover {
          color: #fff;
        }

        /* ── STORIES ── */
        .bdv-stories {
          padding: 40px 0 0 0;
          background: #fff;
        }

        .bdv-stories-inner {
          max-width: 1425px;
          margin: 0 auto;
          padding: 0 40px;
        }

        .bdv-story-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          margin-bottom: 100px;
        }

        .bdv-story-row:last-child {
          margin-bottom: 0;
        }

        .bdv-story-img-wrap {
          position: relative;
          height: 450px;
          overflow: hidden;
          background: #fcfcfc;
        }

        .bdv-story-img {
          object-fit: cover;
        }

        .bdv-story-content h3 {
          font-size: 32px;
          font-weight: 400;
          color: #111;
          margin-bottom: 24px;
          text-transform: uppercase;
        }

        .bdv-story-content p {
          font-size: 16px;
          line-height: 1.8;
          color: #666;
        }

        @media (max-width: 1100px) {
          .bdv-root {
            padding: 30px 40px;
          }
          .bdv-inner {
            grid-template-columns: 1fr;
            padding: 40px 0;
          }
          .bdv-img-side {
            height: 400px;
            padding: 20px;
          }
          .bdv-content-side {
            height: auto;
            overflow: visible;
            border-top: none;
          }
          .bdv-text-wrap {
            padding: 24px 30px;
          }
          .bdv-footer {
            padding: 24px 30px;
          }
          .bdv-stories-inner {
            padding: 0;
          }
          .bdv-story-row {
            grid-template-columns: 1fr;
            gap: 30px;
            margin-bottom: 60px;
          }
          .bdv-story-img-wrap {
            height: 320px;
          }
        }

        @media (max-width: 640px) {
          .bdv-root {
            padding: 20px 16px;
          }
          .bdv-inner {
            padding: 20px 0;
          }
          .bdv-img-side {
            height: 280px;
            padding: 15px;
          }
          .bdv-text-wrap {
            padding: 24px 20px;
          }
          .bdv-title {
            font-size: 24px;
            margin-bottom: 8px;
          }
          .bdv-price-wrap {
            margin-bottom: 12px;
          }
          .bdv-price {
            font-size: 20px;
          }
          .bdv-desc {
            font-size: 13px;
            margin-bottom: 16px;
          }
          .bdv-emi-circle-btn {
            width: 65px;
            height: 65px;
            top: 20px;
            right: 20px;
            border-width: 1px;
          }
          .bdv-emi-circle-price {
            font-size: 9px;
          }
          .bdv-emi-circle-btn .circular-text span {
            font-size: 8px !important;
          }
          .bdv-colors-wrap {
            margin-top: 16px;
          }
          .bdv-colors-label {
            margin-bottom: 8px;
          }
          .bdv-colors-grid {
            display: grid;
            grid-template-columns: repeat(5, 32px);
            gap: 12px;
          }
          .bdv-stat-item {
            padding: 16px 8px;
          }
          .bdv-stat-val {
            font-size: 15px;
          }
          .bdv-stat-label {
            font-size: 9px;
          }
          .bdv-footer {
            padding: 20px;
            flex-direction: column;
            gap: 12px;
          }
          .bdv-anim-btn {
            height: 52px;
            flex: none;
            width: 100%;
            font-size: 12px;
          }
          .bdv-story-content h3 {
            font-size: 24px;
            margin-bottom: 16px;
          }
          .bdv-story-content p {
            font-size: 14px;
          }
          .bdv-story-img-wrap {
            height: 220px;
          }
        }
      `}</style>

      {/* Top Story Section */}
      {bike.stories && bike.stories.length > 0 && (
        <div className="bdv-stories" style={{ paddingBottom: '40px' }}>
          <div className="bdv-stories-inner">
            {bike.stories.slice(0, 1).map((story, index) => (
              <div className="bdv-story-row" key={index}>
                <div className="bdv-story-img-wrap">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="bdv-story-img"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 650px"
                  />
                </div>
                <div className="bdv-story-content">
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Details Section */}
      <div className="bdv-inner">
        <div className="bdv-img-side">
          <Image
            src={selectedColor.image}
            alt={bike.name}
            fill
            className="bdv-img"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
            priority
            key={selectedColor.name}
          />
        </div>

        <div className="bdv-content-side">
          <div className="bdv-text-wrap">
            <h1 className="bdv-title">{displayName}</h1>
            {selectedColor.price && (
              <div className="bdv-price-wrap">
                <span className="bdv-price">{selectedColor.price}</span>
                {bike.emiStarting > 0 && !bike.comingSoon && (
                  <a
                    href={waEmiLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bdv-emi-circle-btn"
                  >
                    <CircularText
                      text="LOWEST·DOWN·PAYMENT·"
                      onHover="speedUp"
                      spinDuration={20}
                      className="custom-class"
                    />
                    <div className="bdv-emi-circle-price">
                      ₹{bike.emiStarting.toLocaleString('en-IN')}
                    </div>
                  </a>
                )}
              </div>
            )}
            <p className="bdv-desc">{bike.description}</p>

            {bike.colors && bike.colors.length > 0 && (
              <div className="bdv-colors-wrap">
                <span className="bdv-colors-label">Color: {selectedColor.name}</span>
                <div className="bdv-colors-grid">
                  {bike.colors.map((c, i) => (
                    <button
                      key={i}
                      className={`bdv-color-btn ${selectedColor.name === c.name ? 'active' : ''}`}
                      style={{ backgroundColor: c.hex }}
                      onClick={() => setSelectedColor(c)}
                      aria-label={c.name}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {(() => {
            const validStats = (bike.stats || []).filter(
              (s) => s && s.val && String(s.val).trim() !== '' && String(s.val).trim() !== '-'
            );
            return validStats.length > 0 ? (
              <div className="bdv-stats-grid">
                {validStats.map((s, i) => (
                  <div className="bdv-stat-item" key={i}>
                    <span className="bdv-stat-val">{s.val}</span>
                    <span className="bdv-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            ) : null;
          })()}

          <div className="bdv-footer">
            <a
              href={waEnquireLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bdv-anim-btn bdv-anim-btn-primary"
            >
              <span className="bdv-anim-btn-icon"><MessageSquare size={18} /></span>
              <span className="bdv-anim-btn-track">
                <span className="bdv-anim-btn-label">Enquire Now</span>
                <span className="bdv-anim-btn-clone">Enquire Now</span>
              </span>
            </a>

            {bike.brochure && String(bike.brochure).trim() !== '' && (
              <a
                href={bike.brochure}
                download
                className="bdv-anim-btn bdv-anim-btn-secondary"
              >
                <span className="bdv-anim-btn-icon"><Download size={18} /></span>
                <span className="bdv-anim-btn-track">
                  <span className="bdv-anim-btn-label">Brochure</span>
                  <span className="bdv-anim-btn-clone">Brochure</span>
                </span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Stories Section */}
      {bike.stories && bike.stories.length > 1 && (
        <div className="bdv-stories" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
          <div className="bdv-stories-inner">
            {bike.stories.slice(1).map((story, index) => (
              <div
                className="bdv-story-row"
                key={index}
                style={{ marginBottom: index !== bike.stories.slice(1).length - 1 ? '80px' : '0' }}
              >
                <div className="bdv-story-img-wrap">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="bdv-story-img"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 650px"
                  />
                </div>
                <div className="bdv-story-content">
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BikeDetailView;