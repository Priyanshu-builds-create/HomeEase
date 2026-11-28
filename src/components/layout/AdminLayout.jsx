import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';

export default function AdminLayout({ children, role = 'admin' }) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-surface-container-low text-on-surface">
      <AdminSidebar
        role={role}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="p-2 -ml-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 lg:hidden focus:outline-none focus:ring-2 focus:ring-primary/20"
              aria-label="Open sidebar menu"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-surface-container text-gray-700">
              {role === 'admin' ? 'Super Admin Workspace' : 'Verified Partner Portal'}
            </span>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <button className="p-2 text-gray-500 hover:text-gray-900 rounded-full hover:bg-gray-100 relative">
              <span className="material-symbols-outlined text-xl">notifications</span>
              <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-2 right-2 ring-2 ring-white"></span>
            </button>
            <div className="h-4 w-px bg-gray-200"></div>
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-gray-900">Delhi NCR Central</p>
              <p className="text-[10px] text-emerald-600 font-semibold">System Operational</p>
            </div>
          </div>
        </header>
        <div className="p-4 sm:p-6 md:p-8 flex-1">{children}</div>
      </main>
    </div>
  );
}

