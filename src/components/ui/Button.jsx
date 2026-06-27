import React from 'react';

export function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) {
  const baseStyle = "px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-text-primary text-background hover:bg-white/90 active:scale-95",
    secondary: "bg-card text-text-primary border border-white/10 hover:border-white/30 hover:bg-white/5 active:scale-95",
    accentBlue: "bg-accent-blue text-background hover:bg-[#2CA8E0] active:scale-95",
    accentOrange: "bg-accent-orange text-background hover:bg-[#E66E00] active:scale-95",
    ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/5"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
