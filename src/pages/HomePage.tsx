import React from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import { useNavigate } from 'react-router-dom';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { useScreenSize } from '../hooks/useScreenSize';
import { useContentData } from '../hooks/useContentData';
import { useTranslations } from '../hooks/useTranslations';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../contexts/LanguageContext';
import { getOptimizedImagePath } from '../utils/imageUtils';
import { PIHLA_FOLK_PALETTE } from '../styles/colorPalettes';

interface HomeSection {
  header?: string;
  text?: string; // CMS can save sections without text
  image?: string;
  photographer?: string;
  imagePosition?: 'left' | 'right';
  maxTextLength?: number;
}

interface HomeContent {
  name: string;
  subtitle: string;
  heroParagraph1: string;
  heroParagraph2: string;
  showButton1: boolean;
  ctaButton1Text: string;
  ctaButton1Link: string;
  showButton2: boolean;
  ctaButton2Text: string;
  ctaButton2Link: string;
  showMedia?: boolean;
  mediaType?: 'image' | 'video';
  mediaUrl?: string;
  mediaVideoUrl?: string;
  heroPhotographer?: string;
  showLogo?: boolean;
  logoPositionHorizontal?: 'left' | 'right';
  logoPositionVertical?: 'up' | 'middle' | 'down';
  additionalText?: string;
  sections?: HomeSection[];
}

/**
 * HomePage for Portfolio Template
 *
 * Full-width hero design:
 * - Large hero image fills width
 * - Text content below image
 * - Clean, modern presentation
 * - Fixed navigation header
 * - Responsive spacing for mobile/tablet/desktop
 * - Optional additional sections below
 */

const truncateText = (
  text: string | undefined,
  maxLength: number
): string => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

export const HomePage: React.FC = () => {
  const { isMobile } = useScreenSize();
  const navigate = useNavigate();
  const data = useContentData<HomeContent>('home.json');
  const t = useTranslations();
  const { language } = useLanguage();
  const colors = PIHLA_FOLK_PALETTE.colors;
  const photoLabel = language === "fi" ? "kuva" : "photo";

  // Shared link renderer for light background sections
  const linkComponents: Components = {
    p: ({children}) => (
      <p style={{margin: '0 0 0.75em 0', fontSize: 'inherit', lineHeight: 'inherit', color: 'inherit'}}>{children}</p>
    ),
    a: ({href, children}) => href?.startsWith('/')
      ? <a href={href} onClick={(e) => { e.preventDefault(); navigate(href); }} style={{color: colors.accentPrimary, textDecoration: 'underline'}}>{children}</a>
      : <a href={href} style={{color: colors.accentPrimary, textDecoration: 'underline'}} target="_blank" rel="noopener noreferrer">{children}</a>
  };

  // Set page metadata for SEO
  usePageMeta({
    title: t.seo.home.title,
    description: t.seo.home.description
  });

  if (!data) {
    return (
      <>
        <Navigation showName={true} />
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          color: colors.bgPrimary
        }}>
          {t.common.loading}
        </div>
      </>
    );
  }

  return (
    <>
    <Navigation showName={true} />

    {/* Hero Section */}
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
      }}
    >
      {/* Full-page Background Wallpaper */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/assets/kuosiRaportti.jpg)',
          backgroundSize: '300px',
          backgroundRepeat: 'repeat',
          backgroundPosition: 'top left',
          zIndex: -1
        }}
      />

      {/* Outer Container for width control */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '1200px',
          width: '95%',
          margin: '0 auto',
          padding: isMobile ? '1rem' : '2rem',
          boxSizing: 'border-box',
          marginTop: isMobile ? '80px' : '120px',
          display: 'flex',
          flexDirection: 'column',
          gap: isMobile ? '1.5rem' : '1rem'
        }}
      >
        {/* Main Container */}
        <div
          style={{
            backgroundColor: 'rgba(244, 244, 244, 0.80)',
            backdropFilter: 'blur(5px)',
            borderRadius: '16px',
            padding: isMobile ? '1.5rem' : '2.5rem',
            boxSizing: 'border-box',
            boxShadow: '0 12px 40px rgba(12, 12, 12, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            width: '100%',
            color: colors.textPrimary,
            gap: isMobile ? '1.5rem' : '2rem'
          }}
        >
            {/* Hero Media */}
            {data.showMedia && (data.mediaUrl || data.mediaVideoUrl) && (
              <div
                style={{
                  width: '100%',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                {data.mediaType === 'video' && data.mediaVideoUrl ? (
                  <video
                    src={data.mediaVideoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      width: '100%',
                      height: 'auto',
                      display: 'block'
                    }}
                  />
                ) : data.mediaUrl ? (
                  <img
                    src={getOptimizedImagePath(data.mediaUrl)}
                    alt={data.name}
                    style={{
                      width: '100%',
                      height: 'auto',
                      display: 'block'
                    }}
                  />
                ) : null}

                {/* Logo overlay */}
                {data.showLogo !== false && (data.mediaUrl || data.mediaVideoUrl) && (() => {
                  const horizontal = data.logoPositionHorizontal || 'left';
                  const vertical = data.logoPositionVertical || 'middle';

                  const horizontalStyle: React.CSSProperties = horizontal === 'left'
                    ? { left: isMobile ? '1rem' : '2rem' }
                    : { right: isMobile ? '1rem' : '2rem' };

                  let verticalStyle: React.CSSProperties = {};
                  let transform = '';

                  if (vertical === 'up') {
                    verticalStyle = { top: isMobile ? '1rem' : '2rem' };
                  } else if (vertical === 'middle') {
                    verticalStyle = { top: '50%' };
                    transform = 'translateY(-50%)';
                  } else {
                    verticalStyle = { bottom: isMobile ? '1rem' : '2rem' };
                  }

                  return (
                    <div
                      style={{
                        position: 'absolute',
                        ...horizontalStyle,
                        ...verticalStyle,
                        width: '50%',
                        zIndex: 10,
                        pointerEvents: 'none',
                        transform
                      }}
                    >
                      <img
                        src="/assets/pihla-folk-text-logo.png"
                        alt="Pihla Folk"
                        style={{
                          width: '100%',
                          height: 'auto',
                          display: 'block'
                        }}
                      />
                    </div>
                  );
                })()}

                {/* Photographer credit */}
                {data.heroPhotographer && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '0.5rem',
                      right: '0.5rem',
                      backgroundColor: 'rgba(12, 12, 12, 0.6)',
                      color: 'rgba(244, 244, 244, 0.9)',
                      fontSize: '0.75rem',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '3px',
                      zIndex: 11
                    }}
                  >
                    {photoLabel}: {data.heroPhotographer}
                  </span>
                )}
              </div>
            )}

            {/* Red Subtitle */}
            {data.heroParagraph1 && (
              <h1
                style={{
                  fontSize: isMobile ? '1.3rem' : '1.6rem',
                  fontWeight: 600,
                  color: colors.accentPrimary,
                  marginTop: 0,
                  marginBottom: '1.5rem',
                  lineHeight: 1.4
                }}
              >
                {data.heroParagraph1}
              </h1>
            )}

            {/* Main Text Section */}
            <div
              style={{
                fontSize: isMobile ? '1rem' : '1.1rem',
                lineHeight: 1.8,
                color: colors.textPrimary,
                marginTop: 0,
                marginBottom: '1.5rem'
              }}
            >
              <ReactMarkdown components={linkComponents}>
                {[data.heroParagraph2, data.additionalText].filter(Boolean).join('\n\n')}
              </ReactMarkdown>
            </div>

            {/* CTA Buttons */}
            <div
              style={{
                display: 'flex',
                flexDirection: isMobile ? 'column' : 'row',
                gap: '1rem',
                alignItems: isMobile ? 'stretch' : 'flex-start',
                width: isMobile ? '100%' : 'auto'
              }}
            >
              {data.showButton1 && (
                <a
                  href={data.ctaButton1Link}
                  style={{
                    display: 'inline-block',
                    padding: '0.875rem 2rem',
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: colors.bgPrimary,
                    backgroundColor: colors.accentPrimary,
                    border: 'none',
                    borderRadius: '4px',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                    textAlign: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = colors.hoverColor;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = colors.accentPrimary;
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {data.ctaButton1Text}
                </a>
              )}

              {data.showButton2 && (
                <a
                  href={data.ctaButton2Link}
                  style={{
                    display: 'inline-block',
                    padding: '0.875rem 2rem',
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: colors.textPrimary,
                    backgroundColor: 'transparent',
                    border: `2px solid ${colors.borderColor}`,
                    borderRadius: '4px',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                    textAlign: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = colors.bgSecondary;
                    e.currentTarget.style.borderColor = colors.accentPrimary;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.borderColor = colors.borderColor;
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {data.ctaButton2Text}
                </a>
              )}
            </div>

            {/* Additional Sections */}
            {/* Skip completely empty sections (CMS may save blank items) */}
            {data.sections && data.sections
              .filter((section) => section.header || section.text || section.image)
              .map((section, index) => {
            const hasImage = !!section.image;
            const imagePosition = section.imagePosition || 'left';
            const maxLength = section.maxTextLength || (hasImage ? 800 : 10000);
            const displayText = truncateText(section.text, maxLength);

            if (!hasImage) {
              // Text-only section
              return (
                <div
                  key={index}
                  style={{
                    width: '100%',
                    color: colors.textPrimary,
                    paddingTop: isMobile ? '2rem' : '3rem'
                  }}
                >
                  {section.header && (
                    <h2
                      style={{
                        fontSize: isMobile ? '1.5rem' : '2rem',
                        fontWeight: 700,
                        color: colors.accentPrimary,
                        marginTop: 0,
                        marginBottom: '1rem'
                      }}
                    >
                      {section.header}
                    </h2>
                  )}
                  <div
                    style={{
                      fontSize: isMobile ? '0.95rem' : '1.1rem',
                      lineHeight: 1.8,
                      color: colors.textPrimary
                    }}
                  >
                    <ReactMarkdown components={linkComponents}>{displayText}</ReactMarkdown>
                  </div>
                </div>
              );
            }

            // Section with image
            return (
              <div
                key={index}
                style={{
                  width: '100%',
                  paddingTop: isMobile ? '2rem' : '3rem'
                }}
              >
                {section.header && (
                  <h2
                    style={{
                      fontSize: isMobile ? '1.5rem' : '2rem',
                      fontWeight: 700,
                      color: colors.accentPrimary,
                      marginTop: 0,
                      marginBottom: '1rem'
                    }}
                  >
                    {section.header}
                  </h2>
                )}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: isMobile
                      ? 'column'
                      : imagePosition === 'left' ? 'row' : 'row-reverse',
                    alignItems: 'flex-start',
                    gap: isMobile ? '1.5rem' : '2rem',
                    width: '100%'
                  }}
                >
                  {/* Image */}
                  <div
                    style={{
                      maxWidth: isMobile ? '100%' : '40%',
                      width: '100%',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      boxShadow: '0 8px 24px rgba(12, 12, 12, 0.4)',
                      flexShrink: 0,
                      position: 'relative'
                    }}
                  >
                    <img
                      src={getOptimizedImagePath(section.image || "")}
                      alt={section.header || `Section ${index + 1}`}
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block'
                      }}
                    />
                    {section.photographer && (
                      <span
                        style={{
                          position: 'absolute',
                          bottom: '0.5rem',
                          right: '0.5rem',
                          backgroundColor: 'rgba(12, 12, 12, 0.6)',
                          color: 'rgba(244, 244, 244, 0.9)',
                          fontSize: '0.75rem',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '3px'
                        }}
                      >
                        {photoLabel}: {section.photographer}
                      </span>
                    )}
                  </div>

                  {/* Text */}
                  <div
                    style={{
                      flex: 1,
                      color: colors.textPrimary,
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <div
                      style={{
                        fontSize: isMobile ? '0.95rem' : '1.1rem',
                        lineHeight: 1.8,
                        color: colors.textPrimary
                      }}
                    >
                      <ReactMarkdown components={linkComponents}>{displayText}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>

    <Footer />
    </>
  );
};
