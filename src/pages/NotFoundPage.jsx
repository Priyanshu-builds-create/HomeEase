import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Logo from '../components/common/Logo';

export default function NotFoundPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <Layout>
      <div className="min-h-[70vh] flex items-center justify-center py-16 px-4">
        <div className="max-w-lg w-full text-center space-y-8">
          {/* Visual 404 Badge */}
          <div className="relative inline-block">
            <span className="text-8xl md:text-9xl font-black tracking-tighter text-primary/10 select-none">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-3xl bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg border border-gray-100 p-2">
                <Logo variant="iconOnly" size="md" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
              Oops! Page not found
            </h1>
            <p className="text-sm md:text-base text-gray-500 leading-relaxed">
              We couldn't find the page you're looking for. It might have been relocated, removed, or the link may be mistyped.
            </p>
          </div>

          {/* Search bar helper */}
          <form onSubmit={handleSearch} className="relative max-w-md mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for cleaning, AC repair, plumbing..."
              className="w-full pl-11 pr-24 py-3.5 bg-white rounded-2xl border border-gray-200 text-xs font-semibold text-gray-900 shadow-sm focus:ring-2 focus:ring-primary focus:border-primary"
            />
            <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-gray-400 text-xl">
              search
            </span>
            <button
              type="submit"
              className="absolute right-2 top-2 px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-hover shadow-xs transition-colors"
            >
              Search
            </button>
          </form>

          {/* Quick Helpful Links */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-white text-xs font-bold hover:bg-primary-hover shadow-md shadow-primary/20 transition-all"
            >
              <span className="material-symbols-outlined text-base">home</span>
              Return to Homepage
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 shadow-xs transition-colors"
            >
              <span className="material-symbols-outlined text-base">grid_view</span>
              Browse All Services
            </Link>
            <Link
              to="/bookings"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 shadow-xs transition-colors"
            >
              <span className="material-symbols-outlined text-base">receipt_long</span>
              Track My Bookings
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
