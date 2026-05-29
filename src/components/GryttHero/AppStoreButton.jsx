import React from 'react';

export default function AppStoreButton({ text, children, delay }) {
  return (
    <button 
      className="group flex items-center gap-[10px] rounded-full cursor-pointer transition-all duration-220 ease-[cubic-bezier(0.34,1.56,0.64,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[4px] focus-visible:outline-[#FF3C00] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.09)] py-[13px] px-[32px] font-inter font-medium text-[14px] text-white backdrop-blur-[20px] tracking-[0.01em] hover:bg-[rgba(255,255,255,0.09)] hover:border-[rgba(255,255,255,0.18)] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[0_16px_40px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,60,0,0.15)]"
      style={{
        opacity: 0,
        animation: 'fadeUp 0.6s ease forwards',
        animationDelay: delay
      }}
    >
      {children}
      <span className="font-inter font-medium text-[14px] text-white">{text}</span>
    </button>
  );
}
