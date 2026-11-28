import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Logo from '../components/common/Logo';

export default function WorkerRegisterPage() {
  const { registerUser } = useApp();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    trade: 'Electrician',
    experience: '5+ Years',
    city: 'Delhi NCR',
    pincode: '201301',
    idType: 'Aadhaar Card + Trade Certificate',
    password: '',
    agreeTerms: true
  });

  const [submitted, setSubmitted] = useState(false);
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
        address: `${formData.city}, ${formData.pincode} (${formData.trade}, ${formData.experience})`,
        role: 'worker'
      });
      setSubmitted(true);
      setTimeout(() => {
        navigate('/worker/dashboard');
      }, 1500);
    } catch (err) {
      setErrorMessage(err.message || 'Worker registration failed. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-surface-container-low">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-xl border border-gray-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Hero */}
        <div className="lg:col-span-5 bg-gradient-to-br from-emerald-900 via-emerald-700 to-teal-800 p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <Link to="/" className="flex items-center">
              <Logo size="lg" theme="light" />
            </Link>
            <div className="pt-8">
              <span className="px-3 py-1 rounded-full bg-white/20 text-[10px] font-bold tracking-wider uppercase">
                Worker Onboarding
              </span>
              <h2 className="text-3xl font-black tracking-tight mt-3">
                Build Your Business. <br />Earn on Your Terms.
              </h2>
              <p className="text-xs text-emerald-100 mt-3 leading-relaxed">
                Receive consistent customer booking requests, transparent payouts, and verified badges to grow your client base.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-white/20 space-y-2.5">
            <div className="flex items-center gap-2 text-xs text-emerald-100">
              <span className="material-symbols-outlined text-emerald-300 text-sm">payments</span>
              Weekly Direct Bank Account Payouts
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-100">
              <span className="material-symbols-outlined text-emerald-300 text-sm">health_and_safety</span>
              Free Accidental Insurance Coverage
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto space-y-5">
            <div>
              <h3 className="text-2xl font-black text-gray-900 tracking-tight">Create Worker Account</h3>
              <p className="text-xs text-gray-500 mt-1">Start accepting jobs in your local neighborhood</p>
            </div>

            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-semibold text-rose-700 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-rose-600 shrink-0">error</span>
                <span>{errorMessage}</span>
              </div>
            )}

            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <span className="material-symbols-outlined text-3xl">check_circle</span>
                </div>
                <h4 className="text-xl font-black text-gray-900">Application Submitted!</h4>
                <p className="text-xs text-gray-500">Redirecting to your Worker Dashboard...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => { setFormData({ ...formData, fullName: e.target.value }); setErrorMessage(''); }}
                      placeholder="e.g. Rahul Kumar"
                      className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-600 focus:bg-white"
                    />
                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">person</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Primary Trade</label>
                    <select
                      value={formData.trade}
                      onChange={(e) => setFormData({ ...formData, trade: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-600 focus:bg-white cursor-pointer font-medium"
                    >
                      <option value="Electrician">Electrician</option>
                      <option value="Plumber">Plumber</option>
                      <option value="Carpenter">Carpenter</option>
                      <option value="Cleaning Pro">Cleaning Professional</option>
                      <option value="Cook/Chef">Cook / Chef</option>
                      <option value="Gardener">Gardener</option>
                      <option value="Auto Mechanic">Auto Mechanic</option>
                      <option value="Painter">Painter</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Experience</label>
                    <select
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-600 focus:bg-white cursor-pointer font-medium"
                    >
                      <option value="1-3 Years">1 - 3 Years</option>
                      <option value="4-7 Years">4 - 7 Years</option>
                      <option value="8+ Years">8+ Years Master</option>
                    </select>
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
                        placeholder="worker@email.com"
                        className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-600 focus:bg-white"
                      />
                      <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">mail</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Mobile Number</label>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => { setFormData({ ...formData, phone: e.target.value }); setErrorMessage(''); }}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-600 focus:bg-white"
                      />
                      <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">call</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Verification Document Type</label>
                  <input
                    type="text"
                    value={formData.idType}
                    onChange={(e) => setFormData({ ...formData, idType: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-600"
                  />
                  <p className="text-[10px] text-gray-500 mt-1">Our team will verify your certificates within 24 hours.</p>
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
                      className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-600 focus:bg-white"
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
                    className="rounded text-emerald-600 focus:ring-emerald-600 h-3.5 w-3.5 mt-0.5"
                  />
                  <span>
                    I agree to the HomeEase Partner Code of Conduct and Service Standards.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 mt-2"
                >
                  {loading ? (
                    <>
                      <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Registering Partner...
                    </>
                  ) : (
                    <>
                      Join as a Worker
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </>
                  )}
                </button>
              </form>
            )}

            <p className="text-center text-xs text-gray-500 pt-2">
              Already a registered partner?{' '}
              <Link to="/login" className="font-bold text-emerald-700 hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
