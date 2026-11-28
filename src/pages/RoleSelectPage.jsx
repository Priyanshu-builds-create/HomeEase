import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Logo from '../components/common/Logo';

export default function RoleSelectPage() {
  const { switchRole } = useApp();
  const navigate = useNavigate();

  const handleSelectConsumer = () => {
    switchRole('consumer');
    navigate('/register/consumer');
  };

  const handleSelectWorker = () => {
    switchRole('worker');
    navigate('/register/worker');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-surface-container-low">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <Logo size="lg" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            How would you like to use HomeEase?
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            Choose whether you are looking to book trusted doorstep home services or offer your professional trade skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {/* Consumer Role Card */}
          <div
            onClick={handleSelectConsumer}
            className="group bg-white rounded-3xl p-8 border-2 border-transparent hover:border-primary shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">person</span>
              </div>
              <h3 className="text-xl font-black text-gray-900 group-hover:text-primary transition-colors">
                I Need Home Services
              </h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Book verified electricians, plumbers, carpenters, cleaning pros, and cooks for your home in under 60 seconds.
              </p>

              <ul className="mt-6 space-y-2.5 text-xs text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                  Upfront fixed standard pricing
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                  100% background-verified professionals
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                  30-day rework warranty on all services
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <button
                type="button"
                className="w-full py-3 px-4 rounded-2xl bg-primary group-hover:bg-primary-hover text-white text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-2"
              >
                Continue as a Consumer
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Worker / Partner Role Card */}
          <div
            onClick={handleSelectWorker}
            className="group bg-white rounded-3xl p-8 border-2 border-transparent hover:border-emerald-600 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">handyman</span>
              </div>
              <h3 className="text-xl font-black text-gray-900 group-hover:text-emerald-700 transition-colors">
                I Want to Offer Services
              </h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Join our professional partner network. Get daily verified job requests, timely weekly payouts, and grow your earnings.
              </p>

              <ul className="mt-6 space-y-2.5 text-xs text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                  Guaranteed daily booking requests near you
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                  Instant direct bank payouts every week
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                  Free technical safety equipment and insurance
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <button
                type="button"
                className="w-full py-3 px-4 rounded-2xl bg-emerald-600 group-hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-2"
              >
                Continue as a Worker
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>

        <div className="text-center pt-4">
          <p className="text-xs text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-primary hover:underline">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
