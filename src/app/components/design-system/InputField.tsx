import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function InputField({ label, error, className = '', ...props }: InputFieldProps) {
  return (
    <div className="w-full">
      {label && (
        <label 
          className="block text-[14px] mb-2 text-white"
          style={{ 
            fontFamily: 'var(--font-sans)',
            fontWeight: 'var(--font-weight-medium)'
          }}
        >
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 border border-[rgba(255,255,255,0.1)] rounded-lg bg-[#1A1A1A] text-[16px] text-white placeholder:text-[#B0B0B0] focus:outline-none focus:border-[#F49B48] focus:ring-1 focus:ring-[#F49B48] transition-all ${className}`}
        style={{ 
          fontFamily: 'var(--font-sans)',
          fontWeight: 'var(--font-weight-normal)'
        }}
        {...props}
      />
      {error && (
        <p 
          className="mt-2 text-[12px] text-[#DC2626]"
          style={{ 
            fontFamily: 'var(--font-sans)',
            fontWeight: 'var(--font-weight-light)'
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function TextAreaField({ label, error, className = '', ...props }: TextAreaFieldProps) {
  return (
    <div className="w-full">
      {label && (
        <label 
          className="block text-[14px] mb-2 text-white"
          style={{ 
            fontFamily: 'var(--font-sans)',
            fontWeight: 'var(--font-weight-medium)'
          }}
        >
          {label}
        </label>
      )}
      <textarea
        className={`w-full px-4 py-3 border border-[rgba(255,255,255,0.1)] rounded-lg bg-[#1A1A1A] text-[16px] text-white placeholder:text-[#B0B0B0] focus:outline-none focus:border-[#F49B48] focus:ring-1 focus:ring-[#F49B48] transition-all resize-none ${className}`}
        style={{ 
          fontFamily: 'var(--font-serif)',
          fontWeight: 'var(--font-weight-normal)'
        }}
        {...props}
      />
      {error && (
        <p 
          className="mt-2 text-[12px] text-[#DC2626]"
          style={{ 
            fontFamily: 'var(--font-sans)',
            fontWeight: 'var(--font-weight-light)'
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}