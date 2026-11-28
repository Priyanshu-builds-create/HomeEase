import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Logo from '../common/Logo';

export default function Navbar() {
  const { currentUser, switchRole, logoutUser, categories } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(currentUser.location || 'Delhi NCR');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const query = searchQuery.toLowerCase().trim();
    const found = categories.find(c =>
      c.name.toLowerCase().includes(query) ||
      c.title.toLowerCase().includes(query) ||
      c.subServices.some(s => s.name.toLowerCase().includes(query))
    );
    if (found) {
      navigate(`/services/${found.id}`);
    } else {
      navigate(`/services/electrician`);
    }
    setSearchQuery('');
  };

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-surface-container shadow-sm">
      {/* Top Banner for Role Testing / Quick Navigation */}
      <div className="bg-primary/5 border-b border-primary/10 px-4 py-1.5 text-xs text-primary-dark flex items-center justify-between">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-semibold text-primary">
              <span className="material-symbols-outlined text-sm">verified_user</span>
              HomeEase Unified Platform
            </span>
            <span className="hidden md:inline text-gray-400">|</span>
            <span className="hidden md:inline text-gray-600">Active Role Mode:</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-gray-500 text-xs hidden sm:inline">Switch Role:</span>
            <button
              onClick={() => { switchRole('consumer'); navigate('/'); }}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-all ${
                currentUser.role === 'consumer'
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Consumer
            </button>
            <button
              onClick={() => { switchRole('worker'); navigate('/worker/dashboard'); }}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-all ${
                currentUser.role === 'worker'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Worker Portal
            </button>
            <button
              onClick={() => { switchRole('admin'); navigate('/admin'); }}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-all ${
                currentUser.role === 'admin'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Admin Dashboard
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo & Location */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center group">
              <Logo size="md" />
            </Link>

            {/* Location Selector */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-xs font-medium text-gray-700 border border-gray-200">
              <span className="material-symbols-outlined text-sm text-primary">location_on</span>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-transparent border-none text-xs font-semibold text-gray-800 focus:outline-none cursor-pointer pr-2"
              >
                <option value="Delhi NCR">Delhi NCR</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Pune">Pune</option>
              </select>
            </div>
          </div>

          {/* Quick Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search electrician, plumber, AC repair, cleaning..."
                className="w-full pl-10 pr-20 py-2 text-sm bg-surface-container rounded-full border border-transparent focus:border-primary focus:bg-white focus:outline-none transition-all placeholder:text-gray-400"
              />
              <span className="material-symbols-outlined absolute left-3.5 top-2.5 text-gray-400 text-lg">search</span>
              <button
                type="submit"
                className="absolute right-1.5 top-1 bottom-1 px-3 bg-primary text-white rounded-full text-xs font-semibold hover:bg-primary-hover transition-colors"
              >
                Search
              </button>
            </form>
          </div>

          {/* Nav Links & Actions */}
          <div className="hidden md:flex items-center gap-5">
            <Link
              to="/"
              className={`text-sm font-semibold transition-colors ${
                isActive('/') && location.pathname === '/' ? 'text-primary' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <Link
                to="/services"
                onClick={() => setServicesDropdownOpen(false)}
                className={`text-sm font-semibold flex items-center gap-1 transition-colors ${
                  location.pathname.startsWith('/services') ? 'text-primary' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Services
                <span
                  className="material-symbols-outlined text-sm"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setServicesDropdownOpen(!servicesDropdownOpen);
                  }}
                >
                  expand_more
                </span>
              </Link>
              {servicesDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    All Categories
                  </div>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/services/${cat.id}`}
                      onClick={() => setServicesDropdownOpen(false)}
                      className="flex items-center gap-3 px-3.5 py-2 text-sm text-gray-700 hover:bg-surface-container transition-colors"
                    >
                      <span className="material-symbols-outlined text-primary text-lg">{cat.icon}</span>
                      <span className="font-medium">{cat.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/dashboard/bookings"
              className={`text-sm font-semibold flex items-center gap-1.5 transition-colors ${
                location.pathname.startsWith('/dashboard') ? 'text-primary' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="material-symbols-outlined text-lg">calendar_month</span>
              My Bookings
            </Link>

            {/* Worker & Admin Shortcuts */}
            {currentUser.role === 'worker' && (
              <Link
                to="/worker/dashboard"
                className="text-sm font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 hover:bg-emerald-100 transition-colors"
              >
                Worker Portal
              </Link>
            )}

            {currentUser.role === 'admin' && (
              <Link
                to="/admin"
                className="text-sm font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-200 hover:bg-indigo-100 transition-colors"
              >
                Admin Panel
              </Link>
            )}

            {/* Auth / Profile Area */}
            {currentUser.id ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  onBlur={() => setTimeout(() => setProfileDropdownOpen(false), 200)}
                  className="flex items-center gap-2 p-1.5 rounded-full hover:bg-surface-container transition-colors"
                >
                  <img
                    src={currentUser.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-full object-cover border border-primary/30"
                  />
                  <span className="text-xs font-bold text-gray-800 hidden xl:inline">{currentUser.name}</span>
                  <span className="material-symbols-outlined text-gray-400 text-sm">expand_more</span>
                </button>
                {profileDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs font-bold text-gray-900">{currentUser.name}</p>
                      <p className="text-[11px] text-gray-500 truncate">{currentUser.email}</p>
                    </div>
                    <Link
                      to="/dashboard/bookings"
                      className="block px-4 py-2 text-xs font-medium text-gray-700 hover:bg-surface-container"
                    >
                      My Bookings & History
                    </Link>
                    <Link
                      to="/role-select"
                      className="block px-4 py-2 text-xs font-medium text-gray-700 hover:bg-surface-container"
                    >
                      Role Selection Screen
                    </Link>
                    <button
                      onClick={logoutUser}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <Link
                  to="/login"
                  className="text-sm font-bold text-gray-700 hover:text-primary px-3 py-1.5"
                >
                  Log In
                </Link>
                <Link
                  to="/role-select"
                  className="text-sm font-bold text-white bg-primary hover:bg-primary-hover px-4 py-2 rounded-full shadow-sm hover:shadow transition-all"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-gray-700 hover:bg-surface-container focus:outline-none"
            >
              <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-surface-container bg-white px-4 pt-3 pb-6 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-surface-container rounded-full border border-gray-200"
            />
            <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-base">search</span>
          </form>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 bg-surface-container hover:bg-surface-container-high"
            >
              Home
            </Link>
            <Link
              to="/dashboard/bookings"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 bg-surface-container hover:bg-surface-container-high"
            >
              My Bookings
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                location.pathname.startsWith('/services')
                  ? 'bg-primary text-white font-bold'
                  : 'text-gray-700 bg-surface-container hover:bg-surface-container-high'
              }`}
            >
              Services
            </Link>
            <Link
              to="/role-select"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 bg-surface-container hover:bg-surface-container-high"
            >
              Register / Roles
            </Link>
          </div>
          <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">Active Role Mode</span>
            <div className="flex gap-1">
              <button
                onClick={() => { switchRole('consumer'); setMobileMenuOpen(false); navigate('/'); }}
                className={`px-2 py-1 text-xs rounded-lg ${currentUser.role === 'consumer' ? 'bg-primary text-white font-bold' : 'bg-gray-100'}`}
              >
                Consumer
              </button>
              <button
                onClick={() => { switchRole('worker'); setMobileMenuOpen(false); navigate('/worker/dashboard'); }}
                className={`px-2 py-1 text-xs rounded-lg ${currentUser.role === 'worker' ? 'bg-emerald-600 text-white font-bold' : 'bg-gray-100'}`}
              >
                Worker
              </button>
              <button
                onClick={() => { switchRole('admin'); setMobileMenuOpen(false); navigate('/admin'); }}
                className={`px-2 py-1 text-xs rounded-lg ${currentUser.role === 'admin' ? 'bg-indigo-600 text-white font-bold' : 'bg-gray-100'}`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
