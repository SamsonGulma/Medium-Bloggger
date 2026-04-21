import React from 'react';
import { Heart, MessageCircle, UserPlus } from 'lucide-react';

interface Notification {
  id: string;
  type: 'clap' | 'comment' | 'follow';
  user: {
    name: string;
    avatar: string;
  };
  content: string;
  time: string;
  read: boolean;
}

export function NotificationsScreen() {
  const notifications: Notification[] = [
    {
      id: '1',
      type: 'clap',
      user: {
        name: 'Emma Wilson',
        avatar: 'https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=100'
      },
      content: 'clapped for your story "The Future of Remote Work"',
      time: '2h ago',
      read: false
    },
    {
      id: '2',
      type: 'comment',
      user: {
        name: 'James Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?w=100'
      },
      content: 'commented on your story "Mindfulness in the Digital Age"',
      time: '5h ago',
      read: false
    },
    {
      id: '3',
      type: 'follow',
      user: {
        name: 'Alex Thompson',
        avatar: 'https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=100'
      },
      content: 'started following you',
      time: '1d ago',
      read: true
    }
  ];
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'clap':
        return <Heart size={20} className="text-[#DC2626]" />;
      case 'comment':
        return <MessageCircle size={20} className="text-[#F49B48]" />;
      case 'follow':
        return <UserPlus size={20} className="text-white" />;
      default:
        return null;
    }
  };
  
  return (
    <div className="min-h-screen bg-black pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-black border-b border-[rgba(255,255,255,0.1)]">
        <div className="px-4 py-4">
          <h1 
            className="text-[28px] text-white"
            style={{ 
              fontFamily: 'var(--font-serif)',
              fontWeight: 'var(--font-weight-bold)'
            }}
          >
            Notifications
          </h1>
        </div>
      </header>
      
      {/* Notifications List */}
      <main className="max-w-md mx-auto">
        {notifications.map((notification) => (
          <div 
            key={notification.id}
            className={`flex items-start gap-3 px-4 py-4 border-b border-[rgba(255,255,255,0.1)] hover:bg-[#0A0A0A] transition-colors cursor-pointer ${
              !notification.read ? 'bg-[#1A1A0A]' : ''
            }`}
          >
            <img 
              src={notification.user.avatar}
              alt={notification.user.name}
              className="w-12 h-12 rounded-full object-cover flex-shrink-0"
            />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-2">
                <div className="flex-1">
                  <p 
                    className="text-[14px] leading-[20px] text-white"
                    style={{ 
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 'var(--font-weight-normal)'
                    }}
                  >
                    <span style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                      {notification.user.name}
                    </span>{' '}
                    {notification.content}
                  </p>
                  <p 
                    className="text-[12px] text-[#B0B0B0] mt-1"
                    style={{ 
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 'var(--font-weight-light)'
                    }}
                  >
                    {notification.time}
                  </p>
                </div>
                <div className="flex-shrink-0 mt-1">
                  {getIcon(notification.type)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}