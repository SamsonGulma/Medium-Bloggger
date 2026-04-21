import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-lg transition-colors font-medium";
  
  const variantStyles = {
    primary: "bg-[#F49B48] text-[#000000] hover:bg-[#FF9A33] active:bg-[#E88A38]",
    secondary: "bg-[#1A1A1A] text-white hover:bg-[#2A2A2A] active:bg-[#333333]",
    outline: "border border-[#F49B48] text-[#F49B48] hover:bg-[#F49B48]/10 active:bg-[#F49B48]/20",
    ghost: "text-white hover:bg-[#1A1A1A] active:bg-[#2A2A2A]"
  };
  
  const sizeStyles = {
    sm: "px-4 py-2 h-8",
    md: "px-6 py-3 h-12",
    lg: "px-8 py-4 h-14"
  };
  
  const styles = [
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  ].join(' ');
  
  return (
    <button 
      className={styles}
      style={{ fontFamily: 'var(--font-sans)' }}
      {...props}
    >
      {children}
    </button>
  );
}