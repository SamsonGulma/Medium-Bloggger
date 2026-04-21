import React from 'react';
import { X } from 'lucide-react';

interface ChipProps {
  label: string;
  variant?: 'default' | 'selected';
  onRemove?: () => void;
  onClick?: () => void;
}

export function Chip({ label, variant = 'default', onRemove, onClick }: ChipProps) {
  const variantStyles = {
    default: "bg-[#1A1A1A] text-[#B0B0B0] hover:bg-[#2A2A2A]",
    selected: "bg-[#F49B48] text-[#000000]"
  };
  
  return (
    <div 
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[14px] transition-colors cursor-pointer ${variantStyles[variant]}`}
      style={{ 
        fontFamily: 'var(--font-sans)',
        fontWeight: 'var(--font-weight-medium)'
      }}
      onClick={onClick}
    >
      <span>{label}</span>
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="hover:opacity-70 transition-opacity"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}