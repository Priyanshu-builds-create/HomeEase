import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Logo from '../components/common/Logo';

export default function ConsumerRegisterPage() {
  const { registerUser } = useApp();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: 'Delhi NCR',
    password: '',
    agreeTerms: true
  });
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      await registerUser({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        address: formData.city,
        role: 'consumer'
      });
      navigate('/dashboard/bookings');
    } catch (err) {
      setErrorMessage(err.message || 'Registration failed. Please check your information.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-surface-container-low">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-xl border border-gray-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Hero */}
        <div className="lg:col-span-5 bg-gradient-to-br from-primary-dark via-primary to-blue-800 p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <Link to="/" className="flex items-center">
              <Logo size="lg" theme="light" />
            </Link>
            <div className="pt-8">
              <span className="px-3 py-1 rounded-full bg-white/20 text-[10px] font-bold tracking-wider uppercase">
                Consumer Sign Up
              </span>
              <h2 className="text-3xl font-black tracking-tight mt-3">
                Your Home, <br />Well Handled.
              </h2>
              <p className="text-xs text-blue-100 mt-3 leading-relaxed">
                Join thousands of homeowners getting fast, certified doorstep repair, deep cleaning, and appliance servicing.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-white/20 space-y-2">
            <div className="flex items-center gap-2 text-xs text-blue-100">
              <span className="material-symbols-outlined text-emerald-400 text-sm">verified</span>
              100% Background-Checked Technicians
            </div>
            <div className="flex items-center gap-2 text-xs text-blue-100">
              <span className="material-symbols-outlined text-emerald-400 text-sm">shield</span>
              30-Day Money-Back Warranty
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto space-y-5">
            <div>
              <h3 className="text-2xl font-black text-gray-900 tracking-tight">Create Consumer Account</h3>
              <p className="text-xs text-gray-500 mt-1">Book certified pros in 60 seconds</p>
            </div>

            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-semibold text-rose-700 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-rose-600 shrink-0">error</span>
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => { setFormData({ ...formData, fullName: e.target.value }); setErrorMessage(''); }}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:bg-white"
                  />
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">person</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => { setFormData({ ...formData, email: e.target.value }); setErrorMessage(''); }}
                      placeholder="name@email.com"
                      className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:bg-white"
                    />
                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">mail</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => { setFormData({ ...formData, phone: e.target.value }); setErrorMessage(''); }}
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:bg-white"
                    />
                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">call</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">City / Region</label>
                <div className="relative">
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:bg-white cursor-pointer"
                  >
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Pune">Pune</option>
                  </select>
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">location_on</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Create Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => { setFormData({ ...formData, password: e.target.value }); setErrorMessage(''); }}
                    placeholder="Min. 8 characters"
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:bg-white"
                  />
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">lock</span>
                </div>
              </div>

              <label className="flex items-start gap-2 pt-1 cursor-pointer text-xs text-gray-600">
                <input
                  type="checkbox"
                  required
                  checked={formData.agreeTerms}
                  onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                  className="rounded text-primary focus:ring-primary h-3.5 w-3.5 mt-0.5"
                />
                <span>
                  I agree to HomeEase's{' '}
                  <span className="text-primary font-semibold hover:underline">Terms of Service</span> and{' '}
                  <span className="text-primary font-semibold hover:underline">Privacy Policy</span>.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-2xl bg-primary hover:bg-primary-hover disabled:opacity-60 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create My Account
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-xs text-gray-500 pt-2">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-primary hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
