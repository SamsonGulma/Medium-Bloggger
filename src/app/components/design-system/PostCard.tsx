import React from 'react';

interface PostCardProps {
  author: {
    name: string;
    avatar: string;
  };
  title: string;
  preview: string;
  readTime: string;
  date: string;
  coverImage?: string;
  onClick?: () => void;
}

export function PostCard({ 
  author, 
  title, 
  preview, 
  readTime, 
  date, 
  coverImage,
  onClick 
}: PostCardProps) {
  return (
    <article 
      className="p-4 border-b border-[rgba(255,255,255,0.1)] cursor-pointer hover:bg-[#0A0A0A] transition-colors"
      onClick={onClick}
    >
      <div className="flex items-start gap-3 mb-3">
        <img 
          src={author.avatar} 
          alt={author.name}
          className="w-6 h-6 rounded-full object-cover"
        />
        <span 
          className="text-[13px] text-white"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          {author.name}
        </span>
      </div>
      
      <div className="flex gap-4">
        <div className="flex-1 min-w-0">
          <h2 
            className="text-[22px] leading-[28px] mb-2 line-clamp-2 text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-bold)'
            }}
          >
            {title}
          </h2>
          
          <p 
            className="text-[16px] leading-[24px] text-[#B0B0B0] line-clamp-3 mb-4"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-normal)'
            }}
          >
            {preview}
          </p>
          
          <div 
            className="flex items-center gap-2 text-[12px] text-[#B0B0B0]"
            style={{ 
              fontFamily: 'var(--font-sans)',
              fontWeight: 'var(--font-weight-light)'
            }}
          >
            <span>{date}</span>
            <span>·</span>
            <span>{readTime}</span>
          </div>
        </div>
        
        {coverImage && (
          <div className="w-28 h-28 flex-shrink-0">
            <img 
              src={coverImage}
              alt={title}
              className="w-full h-full object-cover rounded"
            />
          </div>
        )}
      </div>
    </article>
  );
}