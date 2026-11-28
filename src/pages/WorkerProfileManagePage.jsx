import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import AdminLayout from '../components/layout/AdminLayout';

export default function WorkerProfileManagePage() {
  const { currentUser, notify } = useApp();

  const [formData, setFormData] = useState({
    name: currentUser.name || 'Rajesh Kumar',
    phone: '+91 98765 43210',
    email: 'rajesh.pro@homeease.in',
    experienceYears: '8',
    serviceRadiusKm: '15',
    serviceZone: 'Delhi NCR (Sector 62 & Noida Central)',
    bio: 'Certified Grade-A Master Technician specializing in residential high-voltage safety wiring, inverter AC servicing, and advanced appliance troubleshooting. Over 8 years of field experience with 4.9-star rating.',
    emergencyContact: '+91 98111 22334 (Brother)'
  });

  const [activeServices, setActiveServices] = useState([
    { id: 'electrical', name: 'Electrical & Wiring', enabled: true, icon: 'bolt' },
    { id: 'ac', name: 'AC Service & Repair', enabled: true, icon: 'ac_unit' },
    { id: 'appliances', name: 'Appliance Diagnostics', enabled: true, icon: 'home_repair_service' },
    { id: 'plumbing', name: 'Plumbing & Drainage', enabled: false, icon: 'plumbing' },
    { id: 'cleaning', name: 'Deep Cleaning Services', enabled: false, icon: 'cleaning_services' },
    { id: 'painting', name: 'Waterproofing & Painting', enabled: false, icon: 'format_paint' }
  ]);

  const [workingDays, setWorkingDays] = useState({
    Mon: true,
    Tue: true,
    Wed: true,
    Thu: true,
    Fri: true,
    Sat: true,
    Sun: false
  });

  const toggleService = (id) => {
    setActiveServices(prev =>
      prev.map(s => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const toggleDay = (day) => {
    setWorkingDays(prev => ({ ...prev, [day]: !prev[day] }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    notify('Profile details and service preferences saved successfully!', 'success');
  };

  return (
    <AdminLayout role="worker">
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2.5">
              <span className="material-symbols-outlined text-emerald-600 text-3xl">badge</span>
              Partner Profile & Trade Settings
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage your professional credentials, active service trades, working zone, and operating hours.
            </p>
          </div>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all self-start sm:self-auto"
          >
            <span className="material-symbols-outlined text-base">save</span>
            Save All Changes
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Profile Overview Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-card">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-gray-100">
              <div className="relative group">
                <img
                  src={currentUser.avatar || "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80"}
                  alt="Profile"
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-500 shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => notify('Photo upload dialog simulated', 'info')}
                  className="absolute inset-0 bg-black/40 text-white rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <span className="material-symbols-outlined text-xl">photo_camera</span>
                </button>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-gray-900">{formData.name}</h2>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    <span className="material-symbols-outlined text-xs">verified</span>
                    Tier-1 Verified Partner
                  </span>
                </div>
                <p className="text-xs font-semibold text-gray-600 mt-0.5">Rating: ★ 4.92 (184 reviews) · HomeEase Pro since Mar 2024</p>
                <p className="text-[11px] text-gray-400 mt-1">Badge ID: HEP-9048-IND · Background check passed</p>
              </div>
            </div>

            {/* Basic Info Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Full Legal Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2.5 bg-surface-container border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Phone Number (Registered)</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2.5 bg-surface-container border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2.5 bg-surface-container border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Experience (Years)</label>
                <input
                  type="number"
                  value={formData.experienceYears}
                  onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                  className="w-full px-3 py-2.5 bg-surface-container border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Service Radius</label>
                <div className="relative">
                  <input
                    type="number"
                    value={formData.serviceRadiusKm}
                    onChange={(e) => setFormData({ ...formData, serviceRadiusKm: e.target.value })}
                    className="w-full px-3 py-2.5 bg-surface-container border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                  <span className="absolute right-3 top-2.5 text-xs text-gray-400 font-bold">KM</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Emergency Contact</label>
                <input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  className="w-full px-3 py-2.5 bg-surface-container border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className="text-xs font-bold text-gray-700 block mb-1">Service Zone & Landmark Base</label>
                <input
                  type="text"
                  value={formData.serviceZone}
                  onChange={(e) => setFormData({ ...formData, serviceZone: e.target.value })}
                  className="w-full px-3 py-2.5 bg-surface-container border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className="text-xs font-bold text-gray-700 block mb-1">Professional Bio / Introduction for Customers</label>
                <textarea
                  rows="3"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full px-3 py-2 bg-surface-container border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Active Skills & Categories Toggle */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-card">
            <h3 className="text-base font-black text-gray-900">Active Service Capabilities</h3>
            <p className="text-xs text-gray-500 mt-0.5 mb-4">
              Toggle the trades you are certified for and currently accepting on-demand jobs for.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeServices.map((service) => (
                <div
                  key={service.id}
                  onClick={() => toggleService(service.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    service.enabled
                      ? 'bg-emerald-50/60 border-emerald-300 text-emerald-950'
                      : 'bg-surface-container-low border-gray-200 text-gray-500 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`material-symbols-outlined text-2xl ${service.enabled ? 'text-emerald-600' : 'text-gray-400'}`}>
                      {service.icon}
                    </span>
                    <div>
                      <p className="text-xs font-bold">{service.name}</p>
                      <p className="text-[10px] text-gray-500">
                        {service.enabled ? '● Active in Dispatch' : '○ Paused'}
                      </p>
                    </div>
                  </div>
                  <div className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors ${
                    service.enabled ? 'bg-emerald-600 justify-end' : 'bg-gray-300 justify-start'
                  }`}>
                    <div className="bg-white w-4 h-4 rounded-full shadow-xs" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Working Days & Schedule Availability */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-card">
            <h3 className="text-base font-black text-gray-900">Weekly Operating Days</h3>
            <p className="text-xs text-gray-500 mt-0.5 mb-4">
              Select the days when customers can book your standard service slots.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {Object.entries(workingDays).map(([day, active]) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`w-12 h-12 rounded-xl text-xs font-black transition-all flex items-center justify-center border ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-surface-container text-gray-500 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Verification & Compliance Status */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-card">
            <h3 className="text-base font-black text-gray-900 mb-4">Verification & Compliance Documents</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-600 text-2xl">verified_user</span>
                <div>
                  <p className="text-xs font-bold text-gray-900">National ID (Aadhaar)</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">Verified on Mar 12, 2024</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-600 text-2xl">license</span>
                <div>
                  <p className="text-xs font-bold text-gray-900">Skill Trade Certification</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">Grade A Electrician</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-600 text-2xl">policy</span>
                <div>
                  <p className="text-xs font-bold text-gray-900">Police Background Check</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">Clear & Valid (2026)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Save Action */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all"
            >
              Save All Changes
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
