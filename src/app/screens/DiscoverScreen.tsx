import React from 'react';
import { Search } from 'lucide-react';
import { Chip } from '../components/design-system/Chip';
import { InputField } from '../components/design-system/InputField';

export function DiscoverScreen() {
  const [selectedTopics, setSelectedTopics] = React.useState<string[]>([]);
  
  const topics = [
    'Technology', 'Design', 'Writing', 'Self Improvement', 
    'Programming', 'Business', 'Health', 'Science',
    'Travel', 'Food', 'Photography', 'Culture'
  ];
  
  const handleTopicClick = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter(t => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };
  
  return (
    <div className="min-h-screen bg-black pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-black border-b border-[rgba(255,255,255,0.1)]">
        <div className="px-4 py-4">
          <h1 
            className="text-[28px] mb-4 text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-bold)'
            }}
          >
            Discover
          </h1>
          <div className="relative">
            <Search 
              size={20} 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B0B0B0]"
            />
            <InputField
              placeholder="Search topics and authors..."
              className="pl-12"
            />
          </div>
        </div>
      </header>
      
      {/* Topics */}
      <main className="max-w-md mx-auto px-4 py-6">
        <h2 
          className="text-[22px] mb-4 text-white"
          style={{ 
            fontFamily: 'var(--font-serif)',
            fontWeight: 'var(--font-weight-semibold)'
          }}
        >
          Explore Topics
        </h2>
        
        <div className="flex flex-wrap gap-3">
          {topics.map((topic) => (
            <Chip
              key={topic}
              label={topic}
              variant={selectedTopics.includes(topic) ? 'selected' : 'default'}
              onClick={() => handleTopicClick(topic)}
            />
          ))}
        </div>
        
        {selectedTopics.length > 0 && (
          <div className="mt-8">
            <h3 
              className="text-[18px] mb-4 text-white"
              style={{ 
                fontFamily: 'var(--font-serif)',
                fontWeight: 'var(--font-weight-semibold)'
              }}
            >
              Your Interests ({selectedTopics.length})
            </h3>
            <div className="flex flex-wrap gap-3">
              {selectedTopics.map((topic) => (
                <Chip
                  key={topic}
                  label={topic}
                  variant="selected"
                  onRemove={() => handleTopicClick(topic)}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}