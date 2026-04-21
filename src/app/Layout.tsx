import { Outlet, useLocation } from 'react-router';
import { BottomNavigation } from './components/BottomNavigation';

export function Layout() {
  const location = useLocation();
  
  // Hide bottom navigation on article view page and design system showcase
  const hideBottomNav = location.pathname.startsWith('/article/') || location.pathname === '/design-system';
  
  return (
    <div className="min-h-screen bg-black">
      <Outlet />
      {!hideBottomNav && <BottomNavigation />}
    </div>
  );
}