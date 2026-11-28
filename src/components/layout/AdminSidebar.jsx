import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Logo from '../common/Logo';

export default function AdminSidebar({ role = 'admin', isOpen = false, onClose = () => {} }) {
  const location = useLocation();
  const { currentUser, switchRole, workerOnline, setWorkerOnline } = useApp();

  const adminLinks = [
    { name: 'Overview', path: '/admin', icon: 'dashboard' },
    { name: 'Services Control', path: '/admin/services', icon: 'design_services' },
    { name: 'All Bookings', path: '/admin/bookings', icon: 'receipt_long' },
    { name: 'User Management', path: '/admin/users', icon: 'group' },
    { name: 'Worker Verification', path: '/admin/verifications', icon: 'verified_user', badge: 'New' },
    { name: 'Reports & Analytics', path: '/admin/reports', icon: 'monitoring' }
  ];

  const workerLinks = [
    { name: 'Dashboard', path: '/worker/dashboard', icon: 'dashboard' },
    { name: 'Booking Requests', path: '/worker/requests', icon: 'notifications_active', badge: '2 Live' },
    { name: 'My Schedule', path: '/worker/schedule', icon: 'calendar_month' },
    { name: 'Earnings & Payouts', path: '/worker/earnings', icon: 'account_balance_wallet' },
    { name: 'Pro Profile', path: '/worker/profile', icon: 'person' }
  ];

  const links = role === 'admin' ? adminLinks : workerLinks;

  const isActive = (path) => {
    if (path === '/admin' && location.pathname === '/admin') return true;
    if (path === '/worker/dashboard' && location.pathname === '/worker/dashboard') return true;
    if (path !== '/admin' && path !== '/worker/dashboard' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div>
        {/* Brand Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <Link to="/" onClick={onClose} className="flex flex-col">
            <Logo size="sm" showTagline={false} />
            <span className={`text-[9px] font-bold uppercase tracking-wider pl-12 -mt-1 ${
              role === 'admin' ? 'text-indigo-600' : 'text-emerald-600'
            }`}>
              {role === 'admin' ? 'Super Admin Workspace' : 'Verified Partner Portal'}
            </span>
          </Link>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Worker Online Switch if in worker mode */}
        {role === 'worker' && (
          <div className="p-4 mx-3 my-3 rounded-2xl bg-surface-container border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-900">Duty Status</p>
                <p className={`text-[11px] font-semibold ${workerOnline ? 'text-emerald-600' : 'text-gray-500'}`}>
                  {workerOnline ? '● Online & Receiving Jobs' : '○ Offline'}
                </p>
              </div>
              <button
                onClick={() => setWorkerOnline(!workerOnline)}
                className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ${
                  workerOnline ? 'bg-emerald-600 justify-end' : 'bg-gray-300 justify-start'
                }`}
              >
                <div className="bg-white w-4 h-4 rounded-full shadow-md transform transition-transform" />
              </button>
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <div className="px-3 py-4 space-y-1">
          <p className="px-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
            Navigation
          </p>
          {links.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive(item.path)
                  ? role === 'admin'
                    ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200 shadow-sm'
                    : 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`material-symbols-outlined text-lg ${
                  isActive(item.path)
                    ? role === 'admin' ? 'text-indigo-600' : 'text-emerald-600'
                    : 'text-gray-400'
                }`}>
                  {item.icon}
                </span>
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Footer Profile & Switcher */}
      <div className="p-4 border-t border-gray-100 bg-gray-50/50 space-y-3">
        <div className="flex items-center gap-3">
          <img
            src={currentUser.avatar || "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80"}
            alt="Profile"
            className="w-9 h-9 rounded-full object-cover border border-gray-300"
          />
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-gray-900 truncate">{currentUser.name}</p>
            <p className="text-[11px] text-gray-500 capitalize">{role} Account</p>
          </div>
        </div>
        <div className="pt-2 flex gap-2">
          <Link
            to="/"
            onClick={onClose}
            className="w-full text-center py-1.5 px-3 rounded-lg text-xs font-semibold bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
          >
            ← Back to Store
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-gray-200 min-h-screen flex-col shrink-0 shadow-sm sticky top-0 h-screen overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile drawer overlay backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 lg:hidden animate-in fade-in transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </div>
    </>
  );
}
