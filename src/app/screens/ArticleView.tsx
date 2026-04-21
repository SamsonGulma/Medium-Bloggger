import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { mockPosts } from '../data/mockData';
import { ArrowLeft, Heart, Bookmark, Share2, MoreHorizontal } from 'lucide-react';

export function ArticleView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [claps, setClaps] = React.useState(0);
  const [bookmarked, setBookmarked] = React.useState(false);
  
  const post = mockPosts.find(p => p.id === id);
  
  if (!post) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-[#B0B0B0]">Article not found</p>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-black pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-black border-b border-[rgba(255,255,255,0.1)]">
        <div className="flex items-center justify-between px-4 py-4">
          <button 
            onClick={() => navigate('/')}
            className="p-2 hover:bg-[#1A1A1A] rounded-full transition-colors"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <button className="p-2 hover:bg-[#1A1A1A] rounded-full transition-colors">
            <MoreHorizontal size={24} className="text-white" />
          </button>
        </div>
      </header>
      
      {/* Article Content */}
      <article className="max-w-md mx-auto px-6 py-8">
        {/* Title */}
        <h1 
          className="text-[28px] leading-[36px] mb-6 text-white"
          style={{ 
            fontFamily: 'var(--font-serif)',
            fontWeight: 'var(--font-weight-bold)'
          }}
        >
          {post.title}
        </h1>
        
        {/* Author Info */}
        <div className="flex items-center gap-3 mb-8">
          <img 
            src={post.author.avatar} 
            alt={post.author.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <p 
              className="text-[16px] mb-1 text-white"
              style={{ 
                fontFamily: 'var(--font-sans)',
                fontWeight: 'var(--font-weight-semibold)'
              }}
            >
              {post.author.name}
            </p>
            <div 
              className="flex items-center gap-2 text-[12px] text-[#B0B0B0]"
              style={{ 
                fontFamily: 'var(--font-sans)',
                fontWeight: 'var(--font-weight-light)'
              }}
            >
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
        
        {/* Cover Image */}
        {post.coverImage && (
          <div className="mb-8 -mx-6">
            <img 
              src={post.coverImage}
              alt={post.title}
              className="w-full h-64 object-cover"
            />
          </div>
        )}
        
        {/* Article Body */}
        <div 
          className="text-[16px] leading-[28px] text-white"
          style={{ 
            fontFamily: 'var(--font-serif)',
            fontWeight: 'var(--font-weight-normal)'
          }}
        >
          {post.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="mb-6">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
      
      {/* Fixed Bottom Interaction Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0A0A0A] border-t border-[rgba(255,255,255,0.1)] px-6 py-4 safe-area-inset-bottom">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-6">
            <button 
              className="flex items-center gap-2 transition-colors"
              onClick={() => setClaps(claps + 1)}
            >
              <Heart 
                size={24} 
                className={claps > 0 ? 'text-[#DC2626] fill-[#DC2626]' : 'text-[#B0B0B0]'}
              />
              {claps > 0 && (
                <span 
                  className="text-[14px] text-[#B0B0B0]"
                  style={{ 
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 'var(--font-weight-medium)'
                  }}
                >
                  {claps}
                </span>
              )}
            </button>
            
            <button 
              className="transition-colors"
              onClick={() => setBookmarked(!bookmarked)}
            >
              <Bookmark 
                size={24} 
                className={bookmarked ? 'text-[#F49B48] fill-[#F49B48]' : 'text-[#B0B0B0]'}
              />
            </button>
          </div>
          
          <button className="transition-colors">
            <Share2 size={24} className="text-[#B0B0B0]" />
          </button>
        </div>
      </div>
    </div>
  );
}