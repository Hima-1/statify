'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { useMetaStore } from '@/stores/useMetaStore';
import Navbar from './Navbar'; // Desktop Menubar
import Toolbar from '../../data/components/Toolbar';

/**
 * Dashboard header - displays navbar & toolbar based on path
 */
export default function Header() {
  const pathname = usePathname();
  const { meta, isLoaded } = useMetaStore();

  // Determine if navbar should be shown
  // Not shown if on main dashboard (/dashboard) AND no data loaded (meta.name empty)
  const shouldShowNavbar = !(pathname === '/dashboard' && (!meta.name || !isLoaded));

  // Toolbar only appears on data page
  const showToolbar = pathname === '/dashboard/data';

  return (
    <header
      className="w-full bg-background flex flex-col flex-shrink-0"
      data-testid="dashboard-header"
    >
      {/* Desktop Navbar - only shown if data loaded */}
      {shouldShowNavbar && (
        <div className="hidden md:block" data-testid="desktop-navbar">
          <Navbar />
        </div>
      )}

      {/* Mobile Navbar - shown on mobile replacing hamburger */}
      {shouldShowNavbar && (
        <div className="block md:hidden overflow-x-auto whitespace-nowrap" data-testid="mobile-navbar">
          <Navbar />
        </div>
      )}

      {/* Toolbar only shown on data page */}
      {showToolbar && (
        <div className="border-t border-border" data-testid="data-toolbar">
          <Toolbar />
        </div>
      )}
    </header>
  );
}
