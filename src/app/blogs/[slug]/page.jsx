import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { getPostBySlug } from '@/data/blogs';

export const dynamic = 'force-dynamic';

function getBlogApiBase() {
  const envUrl = (process.env.NEXT_PUBLIC_API_URL || 'https://api.tagsbikez.com').trim().replace(/\/+$/, '');
  return envUrl.endsWith('/api') ? envUrl : `${envUrl}/api`;
}

async function getPost(slug) {
  if (!slug) return null;
  const apiBase = getBlogApiBase();

  const raw = String(slug).trim();
  const decoded = decodeURIComponent(raw).trim();

  const candidates = [
    ...new Set([
      decoded,
      decoded.replace(/\s+/g, '-'),
      decoded.toLowerCase(),
      decoded.toLowerCase().replace(/\s+/g, '-'),
      raw,
      raw.replace(/\s+/g, '-'),
    ])
  ].filter(Boolean);

  for (const s of candidates) {
    try {
      const res = await fetch(`${apiBase}/blog/${encodeURIComponent(s)}/`, {
        cache: 'no-store',
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'TagsBikez-Web/1.0',
        },
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (error) {
      console.error(`Error fetching blog post candidate "${s}":`, error);
    }
  }

  return null;
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  if (!slug) return { title: 'Blog Not Found | TagsBikez' };

  const post = (await getPost(slug)) || getPostBySlug(slug);

  if (!post) {
    return { title: 'Blog Not Found | TagsBikez' };
  }

  const seo = post.seo || {};
  const heroImage = (typeof post.image === 'string' && post.image)
    ? post.image
    : (typeof post.image === 'object' && post.image?.src ? post.image.src : "https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=1200");

  const canonicalUrl = seo.canonical_url
    ? (seo.canonical_url.startsWith('http') ? seo.canonical_url : `https://tagsbikez.com${seo.canonical_url.startsWith('/') ? '' : '/'}${seo.canonical_url}`)
    : `https://tagsbikez.com/blogs/${slug}`;

  const rawOgImg = seo.image || heroImage;
  let ogImageUrl = 'https://tagsbikez.com/og-image.png';
  if (typeof rawOgImg === 'string' && rawOgImg) {
    if (rawOgImg.startsWith('http://') || rawOgImg.startsWith('https://')) {
      ogImageUrl = rawOgImg;
    } else if (rawOgImg.startsWith('/media/')) {
      ogImageUrl = `https://api.tagsbikez.com${rawOgImg}`;
    } else {
      ogImageUrl = `https://tagsbikez.com${rawOgImg.startsWith('/') ? '' : '/'}${rawOgImg}`;
    }
  } else if (typeof rawOgImg === 'object' && rawOgImg?.src) {
    const src = String(rawOgImg.src);
    if (src.startsWith('http://') || src.startsWith('https://')) {
      ogImageUrl = src;
    } else {
      ogImageUrl = `https://tagsbikez.com${src.startsWith('/') ? '' : '/'}${src}`;
    }
  }

  const title = seo.title || post.title;
  const description = seo.description || post.excerpt;

  return {
    title,
    description,
    keywords: seo.keywords || '',
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: "Tags Bikez",
      url: canonicalUrl,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    ...(seo.noindex && {
      robots: { index: false, follow: false },
    }),
  };
}

export default async function BlogDetail({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  if (!slug) notFound();

  const post = (await getPost(slug)) || getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const prevPost = post.previous_post && typeof post.previous_post === 'object' ? post.previous_post : null;
  const nextPost = post.next_post && typeof post.next_post === 'object' ? post.next_post : null;

  const heroImage = (typeof post.image === 'string' && post.image)
    ? post.image
    : (typeof post.image === 'object' && post.image?.src ? post.image.src : "https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=1200");
  
  // Extract day from date if possible (e.g., "Mar 20, 2026" -> "20")
  let day = "23";
  if (post.date && typeof post.date === 'string') {
    const parts = post.date.split(' ');
    if (parts.length > 1) {
      day = parts[1].replace(',', '');
    }
  }

  function linkifyHtml(html) {
    if (typeof html !== 'string') return html;
    // Split by HTML tags so URLs inside attributes (e.g. <img src="...">, <a href="...">) are never corrupted
    const tokens = html.split(/(<[^>]+>)/g);
    let insideAnchor = false;
    return tokens
      .map((token) => {
        if (token.startsWith('<')) {
          if (/^<a\b/i.test(token)) insideAnchor = true;
          else if (/^<\/a>/i.test(token)) insideAnchor = false;
          return token;
        }
        if (insideAnchor) return token;
        return token.replace(
          /(https?:\/\/[^\s<"']+)/g,
          '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
        );
      })
      .join('');
  }

  function formatPlainTextBlocks(text) {
    return text
      .split(/\r?\n\s*\r?\n/)
      .map((block) => block.trim())
      .filter(Boolean)
      .map((block) => block.replace(/\r?\n+/g, ' ').replace(/\s{2,}/g, ' ').trim());
  }

  const isHtmlContent =
    typeof post.content === 'string' &&
    /<(p|h[1-6]|div|ul|ol|li|blockquote|table|section|article|figure|img|br)\b/i.test(post.content);

  const rawHtmlContent = isHtmlContent ? linkifyHtml(post.content) : null;

  // Safely normalize non-HTML content to an array of clean paragraphs
  let contentParagraphs = [];
  if (Array.isArray(post.content)) {
    contentParagraphs = post.content.map((p) => linkifyHtml(String(p || '').trim())).filter(Boolean);
  } else if (typeof post.content === 'string' && !isHtmlContent) {
    contentParagraphs = formatPlainTextBlocks(post.content).map(linkifyHtml);
  }

  return (
    <div className="blog-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.seo?.description || post.excerpt || post.title,
            "image": typeof heroImage === "string" ? heroImage : "https://tagsbikez.com/og-image.png",
            "datePublished": post.date || undefined,
            "author": {
              "@type": "Person",
              "name": post.author || "Tags Bikez",
            },
            "publisher": {
              "@type": "Organization",
              "name": "Tags Bikez",
              "url": "https://tagsbikez.com/",
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": `https://tagsbikez.com/blogs/${slug}`,
            },
          }),
        }}
      />
      <style>{`
        .blog-detail-page {
          background-color: #ffffff;
          color: #111;
          min-height: 100vh;
          font-family: var(--font-inter), sans-serif;
          padding-bottom: 0;
        }

        /* --- Main Content Layout --- */
        .content-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          padding: 60px 20px 80px;
        }

        /* Header */
        .header-section {
          text-align: center;
          margin-bottom: 60px;
          padding-top: 20px;
        }
        .main-title {
          font-family: var(--font-inter), sans-serif;
          font-size: clamp(28px, 4vw, 36px);
          font-weight: 800;
          color: #111;
          margin-bottom: 12px;
          line-height: 1.2;
        }
        .date-text {
          color: #888;
          font-size: 11px;
          font-weight: 500;
        }

        /* Grid Layout */
        .article-grid {
          display: block;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Article Body */
        .article-body {
          font-family: var(--font-inter), sans-serif;
          font-size: 17px;
          line-height: 1.8;
          color: #333;
          text-align: left;
          white-space: normal;
          word-break: break-word;
        }
        .article-body p,
        .article-body .blog-paragraph {
          margin: 0 0 20px 0;
          white-space: normal;
        }
        .article-body h1,
        .article-body h2 {
          font-family: var(--font-inter), sans-serif;
          font-size: clamp(22px, 3vw, 28px);
          font-weight: 800;
          color: #111;
          line-height: 1.3;
          margin: 36px 0 14px;
        }
        .article-body h3 {
          font-family: var(--font-inter), sans-serif;
          font-size: clamp(19px, 2.4vw, 22px);
          font-weight: 700;
          color: #111;
          line-height: 1.35;
          margin: 28px 0 12px;
        }
        .article-body h4 {
          font-family: var(--font-inter), sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #111;
          line-height: 1.4;
          margin: 24px 0 10px;
        }
        .article-body h1:first-child,
        .article-body h2:first-child,
        .article-body h3:first-child {
          margin-top: 0;
        }
        .article-body ul {
          list-style-type: disc;
          margin: 0 0 20px 24px;
          padding-left: 8px;
        }
        .article-body ol {
          list-style-type: decimal;
          margin: 0 0 20px 24px;
          padding-left: 8px;
        }
        .article-body li {
          margin-bottom: 8px;
          line-height: 1.75;
          color: #333;
        }
        .article-body strong,
        .article-body b {
          font-weight: 700;
          color: #111;
        }
        .article-body blockquote {
          border-left: 4px solid #e8282b;
          background: #fafafa;
          padding: 16px 20px;
          margin: 24px 0;
          color: #333;
          font-style: italic;
        }
        .article-body table {
          width: 100%;
          border-collapse: collapse;
          margin: 24px 0;
          font-size: 15px;
          display: block;
          overflow-x: auto;
        }
        .article-body th,
        .article-body td {
          border: 1px solid #e5e7eb;
          padding: 12px 14px;
          text-align: left;
        }
        .article-body th {
          background: #f8f9fa;
          font-weight: 700;
          color: #111;
        }
        .article-body img {
          max-width: 100%;
          height: auto;
          border-radius: 6px;
          margin: 20px 0;
        }
        .article-body hr {
          border: 0;
          border-top: 1px solid #e5e7eb;
          margin: 32px 0;
        }
        .article-body a,
        .article-body .blog-paragraph a,
        .blog-paragraph a {
          color: #1a73e8 !important;
          text-decoration: underline !important;
          font-weight: 500;
        }
        .article-body a:hover,
        .article-body .blog-paragraph a:hover,
        .blog-paragraph a:hover {
          text-decoration: none !important;
          color: #1557b0 !important;
        }

        .featured-cover-image {
          position: relative;
          width: 100%;
          max-width: 900px;
          aspect-ratio: 16 / 9;
          margin: 0 auto 36px;
          border-radius: 8px;
          overflow: hidden;
          background: #f5f5f5;
        }
        
        .pull-quote-container {
          display: flex;
          margin: 40px 0;
          align-items: flex-start;
          font-family: var(--font-inter), sans-serif;
        }
        .pull-quote {
          color: #e8282b;
          font-size: 30px;
          line-height: 1.3;
          font-weight: 300;
          flex: 1;
        }
        .quote-side {
          width: 150px;
          padding-left: 20px;
          font-size: 10px;
          color: #111;
          font-weight: 700;
          text-align: left;
        }
        
        .embedded-image {
          float: left;
          width: 500px;
          height: 330px;
          position: relative;
          margin: 12px 40px 24px 0;
        }
        .embedded-caption {
          font-family: var(--font-inter), sans-serif;
          font-size: 9px;
          color: #999;
          margin-top: 8px;
          text-align: left;
        }

        .clear-float {
          clear: both;
        }

        .sub-heading {
          font-family: var(--font-inter), sans-serif;
          font-size: 26px;
          font-weight: 800;
          color: #111;
          margin: 48px 0 24px;
        }

        /* Rating Section */
        .rating-section {
          display: flex;
          gap: 60px;
          margin-top: 32px;
          align-items: flex-start;
          font-family: var(--font-inter), sans-serif;
        }
        .rating-text {
          flex: 1;
          font-family: var(--font-inter), sans-serif;
        }

        /* Footer Nav */
        .footer-nav {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          padding: 0 20px 40px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .nav-card {
          position: relative;
          height: 200px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          text-decoration: none;
          overflow: hidden;
        }
        .nav-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .nav-bg img {
          object-fit: cover;
          filter: brightness(0.6);
          transition: transform 0.5s;
        }
        .nav-card:hover .nav-bg img {
          transform: scale(1.05);
        }
        .nav-content {
          position: relative;
          z-index: 1;
          padding: 24px;
          color: #fff;
        }
        .nav-label {
          font-family: var(--font-inter), sans-serif;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 8px;
          color: #ddd;
        }
        .nav-title {
          font-family: var(--font-inter), sans-serif;
          font-size: 20px;
          font-weight: 700;
        }
        .nav-banner {
          background-color: #e8282b;
          color: #fff;
          font-weight: 700;
          padding: 12px 24px;
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
          font-family: var(--font-inter), sans-serif;
        }
        .nav-banner.right {
          justify-content: space-between;
          flex-direction: row-reverse;
        }

        @media (max-width: 768px) {
          .pull-quote-container {
            flex-direction: column;
            gap: 20px;
          }
          .rating-section {
            flex-direction: column;
          }
          .footer-nav {
            grid-template-columns: 1fr;
          }
          .embedded-image {
            float: none;
            width: 100%;
            height: auto;
            aspect-ratio: 16/9;
            margin: 0 0 16px 0;
          }
        }
      `}</style>

      <div className="content-container">
        
        <div className="header-section">
          <h2 className="main-title">{post.title}</h2>
          <div className="date-text">{post.author} - {post.date}</div>
        </div>

        <div className="article-grid">

          {/* Right Content */}
          <div className="article-body">
            {isHtmlContent ? (
              <>
                {post.excerpt && (
                  <div className="pull-quote-container" style={{ marginTop: 0 }}>
                    <div className="pull-quote">
                      {post.excerpt}
                    </div>
                  </div>
                )}

                <div className="featured-cover-image">
                  <Image
                    src={heroImage}
                    alt={post.title || "Article Image"}
                    fill
                    sizes="(max-width: 900px) 100vw, 900px"
                    style={{ objectFit: 'cover' }}
                    priority
                  />
                </div>

                <div
                  className="blog-rich-content"
                  dangerouslySetInnerHTML={{ __html: rawHtmlContent }}
                />
              </>
            ) : (
              <>
                {contentParagraphs.length > 0 ? (
                  <div
                    className="blog-paragraph"
                    dangerouslySetInnerHTML={{ __html: contentParagraphs[0] }}
                  />
                ) : null}

                {post.excerpt && (
                  <div className="pull-quote-container">
                    <div className="pull-quote">
                      {post.excerpt}
                    </div>
                  </div>
                )}

                <div>
                  <div className="embedded-image">
                    <Image src={heroImage} alt={post.title || "Article Image"} fill style={{ objectFit: 'cover' }} />
                    <div className="embedded-caption">1/3 Scenic riding route captured</div>
                  </div>
                  {contentParagraphs.length > 2 ? (
                    contentParagraphs.slice(1, -1).map((html, idx) => (
                      <div
                        key={idx}
                        className="blog-paragraph"
                        dangerouslySetInnerHTML={{ __html: html }}
                      />
                    ))
                  ) : null}
                </div>
                
                <div className="clear-float"></div>

                {contentParagraphs.length > 1 ? (
                  <div className="rating-section">
                    <div className="rating-text">
                      <div
                        className="blog-paragraph"
                        dangerouslySetInnerHTML={{ __html: contentParagraphs[contentParagraphs.length - 1] }}
                      />
                    </div>
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="footer-nav">
        {prevPost && prevPost.slug ? (
          <div>
            <Link href={`/blogs/${prevPost.slug}`} className="nav-card">
              <div className="nav-bg">
                <Image src={prevPost.image || heroImage} alt={prevPost.title || "Previous article"} fill />
              </div>
              <div className="nav-content">
                <div className="nav-label">Previous</div>
                <div className="nav-title">{prevPost.title}</div>
              </div>
            </Link>
            <div className="nav-banner">
              <span> Previous article</span>
            </div>
          </div>
        ) : <div />}

        {nextPost && nextPost.slug ? (
          <div>
            <Link href={`/blogs/${nextPost.slug}`} className="nav-card">
              <div className="nav-bg">
                <Image src={nextPost.image || heroImage} alt={nextPost.title || "Next article"} fill />
              </div>
              <div className="nav-content">
                <div className="nav-label">Next</div>
                <div className="nav-title">{nextPost.title}</div>
              </div>
            </Link>
            <div className="nav-banner right">
              <span>Next article</span>
            </div>
          </div>
        ) : <div />}
      </div>

    </div>
  );
}
