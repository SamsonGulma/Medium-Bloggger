import React from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Bold, Italic, Heading2, Image as ImageIcon } from 'lucide-react';
import { Button } from '../components/design-system/Button';
import { TextAreaField } from '../components/design-system/InputField';

export function WriteEditor() {
  const navigate = useNavigate();
  const [title, setTitle] = React.useState('');
  const [content, setContent] = React.useState('');
  
  return (
    <div className="min-h-screen bg-black pb-32">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-black border-b border-[rgba(255,255,255,0.1)]">
        <div className="flex items-center justify-between px-4 py-4">
          <button 
            onClick={() => navigate('/')}
            className="p-2 hover:bg-[#1A1A1A] rounded-full transition-colors"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => {
              // Handle publish action
              navigate('/');
            }}
          >
            Publish
          </Button>
        </div>
      </header>
      
      {/* Editor */}
      <main className="max-w-md mx-auto px-6 py-8">
        <div className="space-y-6">
          {/* Title Input */}
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-[28px] leading-[36px] border-none outline-none placeholder:text-[#B0B0B0] bg-transparent text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-bold)'
            }}
          />
          
          {/* Content Input */}
          <TextAreaField
            placeholder="Tell your story..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={20}
            className="border-none outline-none focus:ring-0 focus:border-none px-0 bg-transparent"
          />
        </div>
      </main>
      
      {/* Fixed Formatting Toolbar */}
      <div className="fixed bottom-16 left-0 right-0 bg-[#0A0A0A] border-t border-[rgba(255,255,255,0.1)] px-6 py-4 safe-area-inset-bottom">
        <div className="flex items-center justify-center gap-6 max-w-md mx-auto">
          <button 
            className="p-3 hover:bg-[#1A1A1A] rounded-lg transition-colors"
            aria-label="Bold"
          >
            <Bold size={20} className="text-white" />
          </button>
          
          <button 
            className="p-3 hover:bg-[#1A1A1A] rounded-lg transition-colors"
            aria-label="Italic"
          >
            <Italic size={20} className="text-white" />
          </button>
          
          <button 
            className="p-3 hover:bg-[#1A1A1A] rounded-lg transition-colors"
            aria-label="Heading"
          >
            <Heading2 size={20} className="text-white" />
          </button>
          
          <button 
            className="p-3 hover:bg-[#1A1A1A] rounded-lg transition-colors"
            aria-label="Image"
          >
            <ImageIcon size={20} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}