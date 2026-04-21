import React from 'react';
import { PostCard } from '../components/design-system/PostCard';
import { mockPosts } from '../data/mockData';
import { useNavigate } from 'react-router';
import { Search } from 'lucide-react';

export function HomeFeed() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-black pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-black border-b border-[rgba(255,255,255,0.1)]">
        <div className="flex items-center justify-between px-4 py-4">
          <h1 
            className="text-[28px] text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-bold)'
            }}
          >
            Medium
          </h1>
          <button className="p-2 hover:bg-[#1A1A1A] rounded-full transition-colors">
            <Search size={24} className="text-white" />
          </button>
        </div>
      </header>
      
      {/* Feed */}
      <main className="max-w-md mx-auto">
        {mockPosts.map((post) => (
          <PostCard
            key={post.id}
            author={post.author}
            title={post.title}
            preview={post.preview}
            readTime={post.readTime}
            date={post.date}
            coverImage={post.coverImage}
            onClick={() => navigate(`/article/${post.id}`)}
          />
        ))}
      </main>
    </div>
  );
}