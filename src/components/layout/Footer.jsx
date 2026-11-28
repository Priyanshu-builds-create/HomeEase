import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Logo from '../common/Logo';

export default function Footer() {
  const { categories } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-surface-container-high border-t border-gray-200 text-on-surface">
      {/* Trust Badges Banner */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">100% Verified Pros</h4>
                <p className="text-xs text-gray-500">Government ID & background checked</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">payments</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Upfront Transparent Pricing</h4>
                <p className="text-xs text-gray-500">No hidden fees, pay after service</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">published_with_changes</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">30-Day Service Guarantee</h4>
                <p className="text-xs text-gray-500">Free rework if not satisfied</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">support_agent</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">24/7 Dedicated Support</h4>
                <p className="text-xs text-gray-500">Instant help desk assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center">
              <Logo size="lg" />
            </Link>
            <p className="text-xs text-gray-600 leading-relaxed max-w-sm">
              HomeEase connects homeowners with top-rated, certified local professionals for all home repair, maintenance, cleaning, and lifestyle services with standard pricing and full guarantee.
            </p>
            <div className="pt-2">
              <form onSubmit={handleSubscribe} className="flex max-w-sm gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email for discounts"
                  className="px-3.5 py-2 text-xs rounded-xl bg-white border border-gray-300 focus:outline-none focus:border-primary flex-1"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-hover transition-colors shrink-0"
                >
                  Subscribe
                </button>
              </form>
              {subscribed && (
                <p className="text-xs text-emerald-600 font-semibold mt-1.5 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  Thank you for subscribing!
                </p>
              )}
            </div>
          </div>

          {/* Popular Services */}
          <div>
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Our Services</h4>
            <ul className="space-y-2 text-xs text-gray-600">
              {categories.slice(0, 5).map(cat => (
                <li key={cat.id}>
                  <Link to={`/services/${cat.id}`} className="hover:text-primary transition-colors flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-xs text-primary">{cat.icon}</span>
                    {cat.name} Services
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Services */}
          <div>
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Specialty Services</h4>
            <ul className="space-y-2 text-xs text-gray-600">
              {categories.slice(5).map(cat => (
                <li key={cat.id}>
                  <Link to={`/services/${cat.id}`} className="hover:text-primary transition-colors flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-xs text-primary">{cat.icon}</span>
                    {cat.name} Services
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/role-select" className="hover:text-primary transition-colors font-semibold text-primary">
                  → Join as a Professional
                </Link>
              </li>
            </ul>
          </div>

          {/* Portal Links */}
          <div>
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Platform Portals</h4>
            <ul className="space-y-2 text-xs text-gray-600">
              <li><Link to="/" className="hover:text-primary transition-colors">Consumer Home</Link></li>
              <li><Link to="/dashboard/bookings" className="hover:text-primary transition-colors">My Bookings Dashboard</Link></li>
              <li><Link to="/worker/dashboard" className="hover:text-primary transition-colors font-semibold text-emerald-700">Worker Partner Portal</Link></li>
              <li><Link to="/admin" className="hover:text-primary transition-colors font-semibold text-indigo-700">Admin Control Panel</Link></li>
              <li><Link to="/role-select" className="hover:text-primary transition-colors">Choose Role / Register</Link></li>
              <li><Link to="/login" className="hover:text-primary transition-colors">Login to Account</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-gray-300/80 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 HomeEase Technologies Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-gray-800 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-800 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-800 cursor-pointer">Safety Guidelines</span>
            <span className="hover:text-gray-800 cursor-pointer">Help & FAQs</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
