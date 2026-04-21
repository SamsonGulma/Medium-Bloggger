import React from 'react';
import { Button } from '../components/design-system/Button';
import { PostCard } from '../components/design-system/PostCard';
import { InputField, TextAreaField } from '../components/design-system/InputField';
import { Chip } from '../components/design-system/Chip';

export function DesignSystemShowcase() {
  return (
    <div className="min-h-screen bg-black p-6 pb-24">
      <div className="max-w-md mx-auto space-y-12">
        {/* Header */}
        <header>
          <h1 
            className="text-[28px] mb-2 text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-bold)'
            }}
          >
            Medium Design System
          </h1>
          <p 
            className="text-[16px] text-[#B0B0B0]"
            style={{ 
              fontFamily: 'var(--font-sans)',
              fontWeight: 'var(--font-weight-normal)'
            }}
          >
            Minimalist, Content-first design system using 8dp grid
          </p>
        </header>
        
        {/* Typography */}
        <section>
          <h2 
            className="text-[22px] mb-4 pb-2 border-b border-[rgba(255,255,255,0.1)] text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-semibold)'
            }}
          >
            Typography
          </h2>
          <div className="space-y-4">
            <div>
              <p 
                className="text-[12px] text-[#B0B0B0] mb-2"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                Heading 1 - 28sp Bold (Serif)
              </p>
              <h1 
                className="text-[28px] text-white"
                style={{ 
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 'var(--font-weight-bold)'
                }}
              >
                The Future of Design
              </h1>
            </div>
            
            <div>
              <p 
                className="text-[12px] text-[#B0B0B0] mb-2"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                Heading 2 - 22sp SemiBold (Serif)
              </p>
              <h2 
                className="text-[22px] text-white"
                style={{ 
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 'var(--font-weight-semibold)'
                }}
              >
                Exploring New Possibilities
              </h2>
            </div>
            
            <div>
              <p 
                className="text-[12px] text-[#B0B0B0] mb-2"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                Body - 16sp Regular (Serif)
              </p>
              <p 
                className="text-[16px] text-white"
                style={{ 
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 'var(--font-weight-normal)'
                }}
              >
                This is body text used for article content. It uses a serif font for enhanced readability and a comfortable reading experience.
              </p>
            </div>
            
            <div>
              <p 
                className="text-[12px] text-[#B0B0B0] mb-2"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                Caption - 12sp Light (Sans-serif)
              </p>
              <p 
                className="text-[12px] text-[#B0B0B0]"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                Caption text for metadata and secondary information
              </p>
            </div>
          </div>
        </section>
        
        {/* Colors */}
        <section>
          <h2 
            className="text-[22px] mb-4 pb-2 border-b border-[rgba(255,255,255,0.1)] text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-semibold)'
            }}
          >
            Colors
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="h-16 bg-[#F49B48] rounded-lg mb-2"></div>
              <p 
                className="text-[14px] text-white"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-medium)'
                }}
              >
                Primary
              </p>
              <p 
                className="text-[12px] text-[#B0B0B0]"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                #F49B48
              </p>
            </div>
            
            <div>
              <div className="h-16 bg-[#000000] border border-[rgba(255,255,255,0.1)] rounded-lg mb-2"></div>
              <p 
                className="text-[14px] text-white"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-medium)'
                }}
              >
                Background
              </p>
              <p 
                className="text-[12px] text-[#B0B0B0]"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                #000000
              </p>
            </div>
            
            <div>
              <div className="h-16 bg-[#F49B48] rounded-lg mb-2"></div>
              <p 
                className="text-[14px] text-white"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-medium)'
                }}
              >
                Accent
              </p>
              <p 
                className="text-[12px] text-[#B0B0B0]"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                #F49B48
              </p>
            </div>
            
            <div>
              <div className="h-16 bg-[#B0B0B0] rounded-lg mb-2"></div>
              <p 
                className="text-[14px] text-white"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-medium)'
                }}
              >
                Secondary Text
              </p>
              <p 
                className="text-[12px] text-[#B0B0B0]"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                #B0B0B0
              </p>
            </div>
          </div>
        </section>
        
        {/* Buttons */}
        <section>
          <h2 
            className="text-[22px] mb-4 pb-2 border-b border-[rgba(255,255,255,0.1)] text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-semibold)'
            }}
          >
            Buttons
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <p 
                className="text-[12px] text-[#B0B0B0]"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                Primary Button
              </p>
              <Button variant="primary" size="md">Primary Action</Button>
            </div>
            
            <div className="space-y-2">
              <p 
                className="text-[12px] text-[#B0B0B0]"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                Secondary Button
              </p>
              <Button variant="secondary" size="md">Secondary Action</Button>
            </div>
            
            <div className="space-y-2">
              <p 
                className="text-[12px] text-[#B0B0B0]"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                Outline Button
              </p>
              <Button variant="outline" size="md">Outline Action</Button>
            </div>
            
            <div className="space-y-2">
              <p 
                className="text-[12px] text-[#B0B0B0]"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-light)'
                }}
              >
                Button Sizes
              </p>
              <div className="flex items-center gap-2">
                <Button variant="primary" size="sm">Small</Button>
                <Button variant="primary" size="md">Medium</Button>
                <Button variant="primary" size="lg">Large</Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Input Fields */}
        <section>
          <h2 
            className="text-[22px] mb-4 pb-2 border-b border-[rgba(255,255,255,0.1)] text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-semibold)'
            }}
          >
            Input Fields
          </h2>
          <div className="space-y-4">
            <InputField 
              label="Email Address" 
              placeholder="Enter your email"
            />
            
            <InputField 
              label="With Error" 
              placeholder="Enter value"
              error="This field is required"
            />
            
            <TextAreaField
              label="Story Content"
              placeholder="Write your story..."
              rows={4}
            />
          </div>
        </section>
        
        {/* Chips */}
        <section>
          <h2 
            className="text-[22px] mb-4 pb-2 border-b border-[rgba(255,255,255,0.1)] text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-semibold)'
            }}
          >
            Chips
          </h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Chip label="Technology" variant="default" />
              <Chip label="Design" variant="selected" />
              <Chip label="Writing" variant="default" />
              <Chip label="Selected with Remove" variant="selected" onRemove={() => {}} />
            </div>
          </div>
        </section>
        
        {/* Post Card */}
        <section>
          <h2 
            className="text-[22px] mb-4 pb-2 border-b border-[rgba(255,255,255,0.1)] text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-semibold)'
            }}
          >
            Post Card
          </h2>
          <div className="-mx-6">
            <PostCard
              author={{
                name: 'Sarah Anderson',
                avatar: 'https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=100'
              }}
              title="The Future of Design Systems"
              preview="Creating scalable and maintainable design systems requires thoughtful planning and consistent execution. Here's what I learned building design systems for mobile apps."
              readTime="5 min read"
              date="Mar 18, 2026"
              coverImage="https://images.unsplash.com/photo-1664355680555-12687f77e0d3?w=300"
            />
          </div>
        </section>
        
        {/* 8dp Grid System */}
        <section>
          <h2 
            className="text-[22px] mb-4 pb-2 border-b border-[rgba(255,255,255,0.1)] text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-semibold)'
            }}
          >
            8dp Grid System
          </h2>
          <p 
            className="text-[16px] mb-4 text-[#B0B0B0]"
            style={{ 
              fontFamily: 'var(--font-sans)',
              fontWeight: 'var(--font-weight-normal)'
            }}
          >
            All spacing follows multiples of 8px for consistency
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-[#F49B48]"></div>
              <span 
                className="text-[14px] text-white"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-normal)'
                }}
              >
                8px (1 unit)
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-[#F49B48]"></div>
              <span 
                className="text-[14px] text-white"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-normal)'
                }}
              >
                16px (2 units)
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 bg-[#F49B48]"></div>
              <span 
                className="text-[14px] text-white"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-normal)'
                }}
              >
                24px (3 units)
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-[#F49B48]"></div>
              <span 
                className="text-[14px] text-white"
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 'var(--font-weight-normal)'
                }}
              >
                32px (4 units)
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}