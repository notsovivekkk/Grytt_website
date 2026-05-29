import React from 'react';
import AppStoreButton from './AppStoreButton';

export default function HeroIntro({ expandProgress }) {
  return (
    <div 
      className="absolute top-0 left-0 w-full h-[calc(100vh-120px)] flex flex-col items-center z-10 px-6"
      style={{ 
        paddingTop: 'calc(52px + 40px + clamp(80px, 14vh, 140px))',
        opacity: 1 - expandProgress * 1.5,
        transform: `translateY(${-expandProgress * 60}px)`,
        pointerEvents: expandProgress > 0.5 ? 'none' : 'auto'
      }}
    >
      {/* Main Headline - Contrasting weights and styles */}
      <h1 className="font-jakarta text-center flex flex-col items-center select-none">
        <span style={{
          display: 'block',
          fontWeight: 300,
          fontSize: 'clamp(48px, 8vw, 112px)',
          color: '#FFFFFF',
          lineHeight: 0.95,
          letterSpacing: '-0.04em'
        }}>
          One platform.
        </span>
        <span style={{
          display: 'block',
          fontWeight: 800,
          fontSize: 'clamp(48px, 8vw, 112px)',
          background: 'linear-gradient(90deg, #FF3700 0%, #FF7A00 40%, #FF3700 80%)',
          backgroundSize: '200% auto',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          animation: 'textShimmer 4s linear infinite',
          lineHeight: 0.95,
          letterSpacing: '-0.04em'
        }}>
          Two apps.
        </span>
      </h1>

      {/* Headline to subline gap */}
      <div style={{ height: 'clamp(12px, 2vh, 20px)' }} />

      {/* Subline */}
      <p className="font-inter font-light text-[clamp(16px,2vw,22px)] text-[#555555] tracking-[-0.01em] text-center max-w-[800px]">
        Built for trainers and the people they coach.
      </p>

      {/* Subline to buttons gap */}
      <div style={{ height: 'clamp(40px, 6vh, 72px)' }} />

      {/* App Store Buttons */}
      <div className="flex flex-row flex-wrap justify-center gap-[16px]">
        
        {/* iOS Button */}
        <AppStoreButton text="Download on iOS" delay="0.3s">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
        </AppStoreButton>

        {/* Android Button */}
        <AppStoreButton text="Get it on Android" delay="0.45s">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.5 3.5v17l13.5-8.5L5.5 3.5z" />
          </svg>
        </AppStoreButton>

      </div>
    </div>
  );
}
