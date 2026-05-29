'use client';

import React, { useEffect, useRef, useState } from 'react';
import BrandLogo from './GryttHero/BrandLogo';
import HeroIntro from './GryttHero/HeroIntro';
import ImageReveal from './GryttHero/ImageReveal';

export default function GryttHero() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState({ expand: 0, content: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const totalScroll = rect.height - window.innerHeight;
            const currentScroll = -rect.top;
            
            // Calculate normalized progress [0, 1]
            let p = currentScroll / totalScroll;
            p = Math.max(0, Math.min(1, p));

            // Phase 1 (0 to 0.55): Image expands to full screen
            const expand = Math.min(1, p / 0.55);
            
            // Phase 2 (0.55 to 0.85): Content fades in immediately after full expand
            const content = Math.max(0, Math.min(1, (p - 0.55) / 0.3));

            setProgress({ expand, content });
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger initial calculation
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Prevent background scrolling when menu panel is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const links = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
  ];

  const menuLetters = ['M', 'E', 'N', 'U'];
  const closeLetters = ['C', 'L', 'O', 'S', 'E'];

  return (
    <div className="bg-[#000000] min-h-screen text-white font-sans selection:bg-[#FF3C00] selection:text-white relative">
      
      {/* SECTION 1 - PERSISTENT FLOATING BRAND LOGO */}
      <BrandLogo />

      {/* MENU TRIGGER PILL - fixed right edge, vertical pill */}
      <button 
        onClick={() => setMenuOpen(!menuOpen)}
        className="group fixed right-0 top-1/2 -translate-y-1/2 z-[200] bg-[#111111] border border-[rgba(255,255,255,0.07)] border-r-0 rounded-l-[6px] py-[18px] px-[8px] cursor-pointer flex flex-col items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF3C00] select-none"
      >
        <div className="relative flex flex-col items-center justify-center w-[12px] h-[72px]">
          {/* MENU LETTERS */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {menuLetters.map((char, idx) => (
              <span 
                key={`menu-${idx}`}
                className="block font-inter font-medium text-[9px] tracking-[0.1em] leading-[1.6] uppercase text-[#555555] group-hover:text-white transition-all duration-200"
                style={{
                  opacity: menuOpen ? 0 : 1,
                  transition: `color 200ms ease, opacity 200ms ease`,
                  transitionDelay: menuOpen ? `${idx * 40}ms` : `${idx * 40}ms`
                }}
              >
                {char}
              </span>
            ))}
          </div>

          {/* CLOSE LETTERS */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {closeLetters.map((char, idx) => (
              <span 
                key={`close-${idx}`}
                className="block font-inter font-medium text-[9px] tracking-[0.1em] leading-[1.6] uppercase text-[#555555] group-hover:text-white transition-all duration-200"
                style={{
                  opacity: menuOpen ? 1 : 0,
                  transition: `color 200ms ease, opacity 200ms ease`,
                  transitionDelay: menuOpen ? `${160 + idx * 40}ms` : `${idx * 40}ms`
                }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>
      </button>

      {/* COMPACT SIDE PANEL */}
      <div 
        className="fixed right-0 bg-[#0f0f0f] border border-[rgba(255,255,255,0.07)] border-r-0 z-[199] flex flex-col justify-center px-[28px] py-[28px] transition-transform duration-[0.6s] ease-[cubic-bezier(0.76,0,0.24,1)] rounded-l-[8px]"
        style={{
          top: '50%',
          height: 'auto',
          width: '180px',
          transform: menuOpen ? 'translateY(-50%) translateX(0)' : 'translateY(-50%) translateX(100%)'
        }}
      >
        {/* Navigation Links - Staggered Slide In */}
        <nav className="flex flex-col">
          {links.map((link, index) => (
            <div 
              key={link.label}
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateX(0)' : 'translateX(16px)',
                transition: `opacity 0.4s ease ${0.1 + index * 0.08}s, transform 0.4s ease ${0.1 + index * 0.08}s`
              }}
            >
              <a className="menu-link" href={link.href}>
                <span className="link-default">{link.label}</span>
                <span className="link-hover" aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0 }}>
                  {link.label}
                </span>
              </a>
            </div>
          ))}
        </nav>

        {/* Divider */}
        <div className="h-[1px] bg-[rgba(255,255,255,0.05)] my-[20px] w-full" />

        {/* Social Links Row - Staggered Slide In */}
        <div 
          className="flex flex-row items-center gap-[16px]"
          style={{
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? 'translateX(0)' : 'translateX(16px)',
            transition: `opacity 0.4s ease 0.32s, transform 0.4s ease 0.32s`
          }}
        >
          <a href="#" aria-label="LinkedIn" className="text-white opacity-35 hover:opacity-100 hover:text-[#FF3C00] transition-all duration-[180ms] cursor-pointer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z"/>
            </svg>
          </a>
          <a href="#" aria-label="Instagram" className="text-white opacity-35 hover:opacity-100 hover:text-[#FF3C00] transition-all duration-[180ms] cursor-pointer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll Driven Sequence Container */}
      <main ref={containerRef} className="relative h-[220vh]">
        {/* Pinned Viewport */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center">
          
          {/* BACKGROUND LAYERS */}
          {/* Layer A — top center warm bloom */}
          <div 
            className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[1000px] h-[700px] pointer-events-none z-0"
            style={{ 
              background: 'radial-gradient(ellipse 50% 55% at 50% 15%, rgba(255,55,0,0.14) 0%, rgba(255,55,0,0.06) 35%, rgba(255,55,0,0.02) 55%, transparent 70%)' 
            }}
          />
          
          {/* Layer B — bottom edge fade to deep red-black */}
          <div 
            className="absolute bottom-0 left-0 right-0 h-[40%] pointer-events-none z-0"
            style={{ 
              background: 'linear-gradient(to top, rgba(60,10,0,0.35) 0%, transparent 100%)' 
            }}
          />

          {/* Layer C — very subtle vignette */}
          <div 
            className="absolute inset-0 pointer-events-none z-0"
            style={{ 
              background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(0,0,0,0.6) 100%)' 
            }}
          />

          {/* SECTION 1 - HERO CONTENT (FADES OUT ON SCROLL) */}
          <HeroIntro expandProgress={progress.expand} />

          {/* SECTION 2 - IMAGE REVEAL CONTAINER (EXPANDS AND FADES IN OVERLAY ON SCROLL) */}
          <ImageReveal progress={progress} />

        </div>
      </main>
    </div>
  );
}
