import React from 'react';

export default function BrandLogo() {
  return (
    <div className="fixed top-0 left-1/2 -translate-x-1/2 pt-[52px] z-[100] pointer-events-none">
      <img 
        src="/g_logo@3x.png" 
        alt="Grytt Logo" 
        className="w-[40px] h-[40px] object-contain" 
      />
    </div>
  );
}
