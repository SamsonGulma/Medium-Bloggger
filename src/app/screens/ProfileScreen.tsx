import React from 'react';
import { Settings, Share2, Palette } from 'lucide-react';
import { Button } from '../components/design-system/Button';
import { useNavigate } from 'react-router';

export function ProfileScreen() {
  const navigate = useNavigate();
  
  const userStats = [
    { label: 'Stories', value: '4' },
    { label: 'Followers', value: '1.2K' },
    { label: 'Following', value: '234' }
  ];
  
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
            Profile
          </h1>
          <div className="flex gap-2">
            <button 
              onClick={() => navigate('/design-system')}
              className="p-2 hover:bg-[#1A1A1A] rounded-full transition-colors"
              title="View Design System"
            >
              <Palette size={24} className="text-white" />
            </button>
            <button className="p-2 hover:bg-[#1A1A1A] rounded-full transition-colors">
              <Settings size={24} className="text-white" />
            </button>
          </div>
        </div>
      </header>
      
      {/* Profile Content */}
      <main className="max-w-md mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-8">
          <img 
            src="https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=200"
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover mb-4"
          />
          <h2 
            className="text-[22px] mb-2 text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-semibold)'
            }}
          >
            Sarah Anderson
          </h2>
          <p 
            className="text-[14px] text-[#B0B0B0] text-center mb-4 max-w-xs"
            style={{ 
              fontFamily: 'var(--font-sans)',
              fontWeight: 'var(--font-weight-normal)'
            }}
          >
            Writer passionate about technology, remote work, and sustainable living. 
            Sharing insights to inspire positive change.
          </p>
          
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              Edit Profile
            </Button>
            <button className="p-3 border border-[#F49B48] rounded-lg hover:bg-[#F49B48]/10 transition-colors">
              <Share2 size={16} className="text-[#F49B48]" />
            </button>
          </div>
        </div>
        
        {/* Stats */}
        <div className="flex items-center justify-around py-6 border-y border-[rgba(255,255,255,0.1)] mb-8">
          {userStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p 
                className="text-[22px] mb-1 text-white"
                style={{ 
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 'var(--font-weight-semibold)'
                }}
              >
                {stat.value}
              </p>
              <p 
                className="text-[12px] text-[#B0B0B0]"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        
        {/* Tabs */}
        <div className="border-b border-[rgba(255,255,255,0.1)] mb-6">
          <div className="flex gap-8">
            <button 
              className="pb-4 border-b-2 border-[#F49B48] text-white"
              style={{ 
                fontFamily: 'var(--font-sans)',
                fontWeight: 'var(--font-weight-semibold)'
              }}
            >
              Stories
            </button>
            <button 
              className="pb-4 text-[#B0B0B0]"
              style={{ 
                fontFamily: 'var(--font-sans)',
                fontWeight: 'var(--font-weight-normal)'
              }}
            >
              Drafts
            </button>
            <button 
              className="pb-4 text-[#B0B0B0]"
              style={{ 
                fontFamily: 'var(--font-sans)',
                fontWeight: 'var(--font-weight-normal)'
              }}
            >
              Saved
            </button>
          </div>
        </div>
        
        {/* Story List */}
        <div className="space-y-6">
          <div className="cursor-pointer hover:opacity-70 transition-opacity">
            <h3 
              className="text-[18px] mb-2 text-white"
              style={{ 
                fontFamily: 'var(--font-serif)',
                fontWeight: 'var(--font-weight-semibold)'
              }}
            >
              The Future of Remote Work: Adapting to the New Normal
            </h3>
            <div 
              className="flex items-center gap-2 text-[12px] text-[#B0B0B0]"
              style={{ 
                fontFamily: 'var(--font-sans)',
                fontWeight: 'var(--font-weight-light)'
              }}
            >
              <span>Mar 15</span>
              <span>·</span>
              <span>5 min read</span>
              <span>·</span>
              <span>234 claps</span>
            </div>
          </div>
          
          <div className="cursor-pointer hover:opacity-70 transition-opacity">
            <h3 
              className="text-[18px] mb-2 text-white"
              style={{ 
                fontFamily: 'var(--font-serif)',
                fontWeight: 'var(--font-weight-semibold)'
              }}
            >
              Building Sustainable Cities for Tomorrow
            </h3>
            <div 
              className="flex items-center gap-2 text-[12px] text-[#B0B0B0]"
              style={{ 
                fontFamily: 'var(--font-sans)',
                fontWeight: 'var(--font-weight-light)'
              }}
            >
              <span>Mar 13</span>
              <span>·</span>
              <span>6 min read</span>
              <span>·</span>
              <span>189 claps</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}