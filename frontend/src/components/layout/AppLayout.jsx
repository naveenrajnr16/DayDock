import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import MobileTabBar from './MobileTabBar';
import AssistantWidget from '../assistant/AssistantWidget';
import AddEventModal from '../events/AddEventModal';
import { useEvents } from '../../context/EventContext';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const { isAddEventOpen, setIsAddEventOpen } = useEvents();

  return (
    <div className="relative min-h-screen flex bg-[#F5F5F7] dark:bg-[#000000] text-[#1D1D1F] dark:text-[#F5F5F7] overflow-x-hidden">
      {/* Subtle fixed ambient radial glows for Liquid Glass refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#0071E3]/[0.08] dark:bg-[#0A84FF]/[0.10] blur-[120px]" />
        <div className="absolute -bottom-48 -right-32 w-[560px] h-[560px] rounded-full bg-[#5E5CE6]/[0.07] dark:bg-[#5E5CE6]/[0.10] blur-[130px]" />
      </div>

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        toggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
      />

      <div
        className={`relative z-10 flex-1 flex flex-col min-w-0 transition-all duration-300 ease-out ${
          isSidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-60'
        }`}
      >
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 px-4 py-6 pb-24 lg:px-10 lg:py-9 lg:pb-9">
          <div className="max-w-6xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>

      <MobileTabBar />
      <AssistantWidget />

      <AddEventModal
        isOpen={isAddEventOpen}
        onClose={() => setIsAddEventOpen(false)}
      />
    </div>
  );
}
