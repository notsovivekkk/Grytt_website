'use client';

import React, { useState } from 'react';

export default function ImageReveal({ progress }) {
  const [coachHovered, setCoachHovered] = useState(false);
  const [lifterHovered, setLifterHovered] = useState(false);

  const words = ["Who", "are", "you?"];

  // Compute staggered animation states for subtext, buttons, and footnote
  const subProgress = Math.max(0, Math.min(1, (progress.content - 0.65) / 0.25));
  const btnProgress = Math.max(0, Math.min(1, (progress.content - 0.78) / 0.22));
  const noteProgress = Math.max(0, Math.min(1, (progress.content - 0.9) / 0.1));

  // Button Styles
  const coachStyle = {
    background: 'linear-gradient(135deg, #FF3700 0%, #FF6B00 35%, #CC2200 65%, #FF3700 100%)',
    backgroundSize: '300% 300%',
    animation: 'gradientShift 3s ease infinite',
    color: 'white',
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    fontWeight: 700,
    fontSize: 'clamp(14px, 1.4vw, 16px)',
    padding: '16px 44px',
    borderRadius: '999px',
    border: 'none',
    letterSpacing: '-0.01em',
    boxShadow: coachHovered 
      ? '0 0 0 1px rgba(255,60,0,0.5), 0 16px 48px rgba(255,55,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2)' 
      : '0 0 0 1px rgba(255,60,0,0.3), 0 8px 32px rgba(255,55,0,0.35), inset 0 1px 0 rgba(255,255,255,0.15)',
    cursor: 'pointer',
    transform: coachHovered ? 'scale(1.04) translateY(-2px)' : 'scale(1) translateY(0)',
    transition: 'transform 200ms ease, box-shadow 200ms ease'
  };

  const lifterWrapperStyle = {
    background: lifterHovered 
      ? 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.15), rgba(200,200,255,0.3))'
      : 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05), rgba(200,200,255,0.15))',
    padding: '1px',
    borderRadius: '999px',
    transition: 'all 200ms ease',
    display: 'inline-block',
    cursor: 'pointer',
    transform: lifterHovered ? 'scale(1.04) translateY(-2px)' : 'scale(1) translateY(0)',
    boxShadow: lifterHovered ? '0 16px 48px rgba(0,0,0,0.4)' : 'none'
  };

  const lifterButtonStyle = {
    background: lifterHovered ? 'rgba(255,255,255,0.09)' : 'rgba(20,20,20,0.7)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: 'none',
    color: 'white',
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    fontWeight: 700,
    fontSize: 'clamp(14px, 1.4vw, 16px)',
    padding: '15px 43px',
    borderRadius: '999px',
    letterSpacing: '-0.01em',
    cursor: 'pointer',
    transition: 'all 200ms ease',
    width: '100%'
  };

  return (
    <div 
      className="absolute left-1/2 z-20 flex items-center justify-center bg-[#1A1A1A] overflow-hidden"
      style={{
        top: 0,
        height: '100vh',
        // Interpolates width from 86vw to 100vw
        width: `${86 + (14 * progress.expand)}vw`,
        // Interpolates top radiuses from 20px to 0px
        borderTopLeftRadius: `${20 * (1 - progress.expand)}px`,
        borderTopRightRadius: `${20 * (1 - progress.expand)}px`,
        // Glassmorphism borders fading out
        borderTop: `${1 * (1 - progress.expand)}px solid rgba(255,255,255,${0.08 * (1 - progress.expand)})`,
        borderLeft: `${1 * (1 - progress.expand)}px solid rgba(255,255,255,${0.06 * (1 - progress.expand)})`,
        borderRight: `${1 * (1 - progress.expand)}px solid rgba(255,255,255,${0.06 * (1 - progress.expand)})`,
        // Deep shadow that recedes as it hits full screen
        boxShadow: `0 -20px 80px rgba(255,60,0,${0.06 * (1 - progress.expand)}), 0 -4px 24px rgba(0,0,0,0.6)`,
        // Translates from (100vh - 120px) up to 0 based on progress
        transform: `translate(-50%, calc(${ (1 - progress.expand) * 100 }vh - ${ (1 - progress.expand) * 120 }px))`,
        perspective: '800px'
      }}
    >
      {/* Full Cover Image */}
      <img 
        src="/gtcvr1.png" 
        alt="Grytt Training" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Always-on Dark Gradient Overlay */}
      <div 
        className="absolute inset-0 z-10"
        style={{ 
          background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)' 
        }} 
      />

      {/* Fade-in Content over Image */}
      <div 
        className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6 pb-[80px]"
        style={{ 
          pointerEvents: progress.content > 0.5 ? 'auto' : 'none'
        }}
      >
        {/* Who are you? - Staggered Cinematic Title */}
        <h2 
          className="font-jakarta text-center flex flex-wrap justify-center items-baseline select-none text-[clamp(52px,8vw,96px)] font-extrabold leading-[1.0] tracking-[-0.03em] w-full max-w-[900px]"
        >
          {words.map((word, i) => {
            const wordProgress = Math.max(0, Math.min(1, (progress.content - i * 0.2) / 0.3));
            return (
              <span 
                key={i}
                style={{
                  display: 'inline-block',
                  opacity: wordProgress,
                  transform: `translateY(${(1 - wordProgress) * 40}px) rotateX(${(1 - wordProgress) * 20}deg)`,
                  filter: `blur(${(1 - wordProgress) * 8}px)`,
                  transition: 'none',
                  marginRight: '0.22em',
                  ...(word === 'you?' ? {
                    background: 'linear-gradient(135deg, #FF3700 0%, #FF6B00 50%, #FF3700 100%)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: 'textShimmer 3s linear infinite'
                  } : { color: '#FFFFFF' })
                }}
              >
                {word}
              </span>
            );
          })}
        </h2>
        
        {/* Subtext - Slides up with blur after headline completes */}
        <p 
          className="font-inter font-light text-[#808080] text-[clamp(14px,1.5vw,17px)] text-center max-w-[320px] mt-[16px] tracking-[0.02em] transition-all duration-75"
          style={{
            opacity: subProgress,
            transform: `translateY(${(1 - subProgress) * 20}px)`,
            filter: `blur(${(1 - subProgress) * 4}px)`
          }}
        >
          Pick your path. The platform shapes itself around you.
        </p>
        
        {/* Buttons - Staggered flex group */}
        <div 
          className="flex flex-col sm:flex-row justify-center gap-[20px] w-full mt-[44px] max-w-[480px] transition-all duration-75 select-none"
          style={{
            opacity: btnProgress,
            transform: `translateY(${(1 - btnProgress) * 16}px)`,
            pointerEvents: btnProgress > 0.8 ? 'auto' : 'none'
          }}
        >
          {/* Primary Button: Coach */}
          <button
            style={coachStyle}
            onMouseOver={() => setCoachHovered(true)}
            onMouseOut={() => setCoachHovered(false)}
            className="sm:flex-1 text-center"
          >
            I'm a Coach
          </button>
          
          {/* Secondary Button: Lifter */}
          <div 
            style={lifterWrapperStyle}
            onMouseOver={() => setLifterHovered(true)}
            onMouseOut={() => setLifterHovered(false)}
            className="sm:flex-1"
          >
            <button style={lifterButtonStyle}>
              I'm a Lifter
            </button>
          </div>
        
        </div>
        
        {/* Footnote */}
        <p 
          className="font-inter font-normal text-[11px] text-[#555555] text-center mt-[20px] tracking-[0.04em] transition-opacity duration-75"
          style={{
            opacity: noteProgress * 0.4
          }}
        >
          No account needed to explore.
        </p>
      </div>
    </div>
  );
}
