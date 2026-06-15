/**
 * AppLayout.jsx
 * 
 * The main layout wrapper for authenticated pages.
 * Combines the Sidebar, Navbar, and page content into a responsive layout.
 * 
 * Structure:
 * ┌─────────────────────────────────┐
 * │  Sidebar  │      Navbar        │
 * │           │────────────────────│
 * │           │                    │
 * │           │   Page Content     │
 * │           │   (Outlet)         │
 * │           │                    │
 * └─────────────────────────────────┘
 */

import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function AppLayout() {
  // Controls mobile sidebar open/close
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Controls desktop sidebar collapse
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-black">
      {/* Sidebar - fixed on desktop, toggled on mobile */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        toggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Main content area */}
      <div 
        className={`flex-1 flex flex-col min-w-0 overflow-hidden transition-all duration-300 ${
          isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'
        }`}
      >
        {/* Top navbar */}
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        {/* Page content - scrollable */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {/* Outlet renders the current route's component */}
          <div className="max-w-7xl mx-auto w-full h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
