import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Logo from '../components/common/Logo';

export default function LoginPage() {
  const { loginUser } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('priyanshu@example.com');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState('consumer');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const result = await loginUser(email, password, role);
      const userRole = result?.user?.role || role;
      if (userRole === 'worker') {
        navigate('/worker/dashboard');
      } else if (userRole === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard/bookings');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-surface-container-low">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-xl border border-gray-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Branding Column */}
        <div className="lg:col-span-5 bg-gradient-to-br from-primary-dark via-primary to-blue-800 p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <Link to="/" className="flex items-center">
              <Logo size="lg" theme="light" />
            </Link>
            <div className="pt-6">
              <span className="px-3 py-1 rounded-full bg-white/20 text-[10px] font-bold tracking-wider uppercase">
                Welcome Back
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-3">
                High-Trust Hospitality at your fingertips.
              </h2>
              <p className="text-xs text-blue-100 mt-2 leading-relaxed">
                Log in to view active appointments, schedule trusted experts, or manage your service provider earnings.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-white/20 space-y-2">
            <div className="flex items-center gap-2 text-xs text-blue-100">
              <span className="material-symbols-outlined text-emerald-400 text-sm">check_circle</span>
              50,000+ happy homes served
            </div>
            <div className="flex items-center gap-2 text-xs text-blue-100">
              <span className="material-symbols-outlined text-emerald-400 text-sm">check_circle</span>
              Verified electricians, plumbers, carpenters & cleaners
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto space-y-6">
            <div>
              <h3 className="text-2xl font-black text-gray-900 tracking-tight">Log in to your account</h3>
              <p className="text-xs text-gray-500 mt-1">Select your account type to proceed</p>
            </div>

            {/* Role Tab Selector */}
            <div className="grid grid-cols-3 gap-1 bg-surface-container p-1 rounded-2xl">
              <button
                type="button"
                onClick={() => setRole('consumer')}
                className={`py-2 text-xs font-bold rounded-xl transition-all ${
                  role === 'consumer'
                    ? 'bg-white text-primary shadow-xs'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Consumer
              </button>
              <button
                type="button"
                onClick={() => setRole('worker')}
                className={`py-2 text-xs font-bold rounded-xl transition-all ${
                  role === 'worker'
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Worker
              </button>
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`py-2 text-xs font-bold rounded-xl transition-all ${
                  role === 'admin'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Admin
              </button>
            </div>

            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-semibold text-rose-700 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-rose-600 shrink-0">error</span>
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrorMessage(''); }}
                    required
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                  />
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">mail</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setErrorMessage(''); }}
                    required
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                  />
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">lock</span>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    <span className="material-symbols-outlined text-lg">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-gray-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-primary focus:ring-primary h-3.5 w-3.5"
                  />
                  Remember me
                </label>
                <span className="font-semibold text-primary hover:underline cursor-pointer">
                  Forgot password?
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-2xl bg-primary hover:bg-primary-hover disabled:opacity-60 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Authenticating...
                  </>
                ) : (
                  <>
                    Log In as {role.charAt(0).toUpperCase() + role.slice(1)}
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            {/* Social Logins */}
            <div className="space-y-3 pt-2">
              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="flex-shrink mx-3 text-gray-400 text-[11px]">or continue with</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => { loginUser("google_user@gmail.com", "pass", role); navigate('/dashboard/bookings'); }}
                  className="py-2.5 px-3 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  Google
                </button>
                <button
                  type="button"
                  onClick={() => { loginUser("apple_user@icloud.com", "pass", role); navigate('/dashboard/bookings'); }}
                  className="py-2.5 px-3 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4 fill-current text-gray-900" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.84c.65-.79 1.1-1.89.98-3-.95.04-2.09.63-2.76 1.42-.58.68-1.1 1.77-.96 2.85 1.05.08 2.12-.55 2.74-1.27z"/>
                  </svg>
                  Apple
                </button>
              </div>
            </div>

            <p className="text-center text-xs text-gray-500 pt-2">
              Don't have an account yet?{' '}
              <Link to="/role-select" className="font-bold text-primary hover:underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
