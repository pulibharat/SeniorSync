import React from 'react';

export function Card({ children, className = '', ...props }) {
  return (
    <div 
      className={`bg-black/40 backdrop-blur-3xl rounded-2xl p-6 shadow-2xl border border-white/10 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
