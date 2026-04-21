import React from 'react';
import { Home, Compass, PenSquare, Bell, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

export function BottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Compass, label: 'Discover', path: '/discover' },
    { icon: PenSquare, label: 'Write', path: '/write' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0A0A0A] border-t border-[rgba(255,255,255,0.1)] px-2 py-2 safe-area-inset-bottom">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          const isWrite = item.path === '/write';
          
          if (isWrite) {
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center justify-center gap-1 px-3 py-2 transition-colors"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#F49B48] text-[#000000] shadow-lg">
                  <Icon size={24} />
                </div>
              </button>
            );
          }
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center gap-1 px-3 py-2 transition-colors min-w-[56px]"
            >
              <Icon 
                size={24} 
                className={isActive ? 'text-[#F49B48]' : 'text-[#B0B0B0]'}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span 
                className={`text-[10px] ${isActive ? 'text-[#F49B48]' : 'text-[#B0B0B0]'}`}
                style={{ 
                  fontFamily: 'var(--font-sans)',
                  fontWeight: isActive ? 'var(--font-weight-semibold)' : 'var(--font-weight-normal)'
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}