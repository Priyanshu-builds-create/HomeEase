import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/common/StatusBadge';
import AdminLayout from '../components/layout/AdminLayout';

export default function WorkerDashboardPage() {
  const navigate = useNavigate();
  const {
    currentUser,
    workerJobs,
    workerOnline,
    setWorkerOnline,
    acceptWorkerJob,
    updateWorkerJobStatus
  } = useApp();

  const stats = [
    { label: "Today's Earnings", value: "₹1,850", change: "+15% vs yesterday", icon: "payments", color: "text-emerald-600 bg-emerald-50" },
    { label: "Jobs Completed", value: "4 Jobs", change: "2 Pending Today", icon: "task_alt", color: "text-blue-600 bg-blue-50" },
    { label: "Partner Rating", value: "4.9 ★", change: "184 Verified Reviews", icon: "stars", color: "text-amber-500 bg-amber-50" },
    { label: "Payout Balance", value: "₹12,400", change: "Next Payout: Friday", icon: "account_balance", color: "text-indigo-600 bg-indigo-50" }
  ];

  return (
    <AdminLayout role="worker">
      <div className="space-y-8 max-w-6xl">
        {/* Welcome Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={currentUser.avatar || "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80"}
              alt="Rahul"
              className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500 shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-gray-900">Good Morning, Rahul 👋</h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Master Electrician Pro
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Service Zone: Delhi NCR (Sector 62, Indirapuram, Noida)
              </p>
            </div>
          </div>

          {/* Quick Duty Status */}
          <div className="flex items-center gap-3 bg-surface-container p-3 rounded-2xl border border-gray-200">
            <div className="text-right">
              <p className="text-xs font-bold text-gray-900">Duty Availability</p>
              <p className={`text-[11px] font-semibold ${workerOnline ? 'text-emerald-600' : 'text-gray-500'}`}>
                {workerOnline ? 'Online & Receiving Jobs' : 'Offline'}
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

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500">{s.label}</span>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold ${s.color}`}>
                  <span className="material-symbols-outlined text-xl">{s.icon}</span>
                </div>
              </div>
              <div>
                <p className="text-2xl font-black text-gray-900">{s.value}</p>
                <p className="text-[11px] font-semibold text-emerald-600 mt-0.5">{s.change}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Today's Job Queue */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Today's Assigned Jobs</h2>
              <p className="text-xs text-gray-500">Live booking queue and doorstep navigation</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              {workerJobs.length} Active Jobs
            </span>
          </div>

          <div className="space-y-4">
            {workerJobs.map((job) => (
              <div
                key={job.id}
                className="p-5 rounded-2xl bg-surface-container-low border border-gray-200 hover:border-gray-300 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-200/80 gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                      <span className="material-symbols-outlined text-xl">bolt</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-gray-900">{job.serviceTitle}</h3>
                        <span className="text-xs font-mono text-gray-400">#{job.id}</span>
                      </div>
                      <p className="text-xs text-gray-500">Customer: <span className="font-semibold text-gray-800">{job.customerName}</span> ({job.customerPhone})</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <StatusBadge status={job.status} />
                    <span className="text-sm font-black text-gray-900">₹{job.amount}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-gray-700">
                    <span className="material-symbols-outlined text-primary text-base">schedule</span>
                    <span>Scheduled: <strong className="text-gray-900">{job.scheduledTime}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <span className="material-symbols-outlined text-emerald-600 text-base">near_me</span>
                    <span>Distance: <strong className="text-gray-900">{job.distance}</strong></span>
                  </div>
                  <div className="sm:col-span-2 flex items-start gap-2 text-gray-700">
                    <span className="material-symbols-outlined text-gray-400 text-base shrink-0">pin_drop</span>
                    <span className="truncate">{job.address}</span>
                  </div>
                </div>

                {/* Job Action Buttons */}
                <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(job.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-white flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-sm text-primary">directions</span>
                    Open Maps
                  </a>

                  {job.status === 'Pending Acceptance' && (
                    <button
                      onClick={() => acceptWorkerJob(job.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">check</span>
                      Accept Job Request
                    </button>
                  )}

                  {['Accepted', 'Confirmed'].includes(job.status) && (
                    <button
                      onClick={() => updateWorkerJobStatus(job.id, 'On The Way')}
                      className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">near_me</span>
                      Start Navigation (On The Way)
                    </button>
                  )}

                  {job.status === 'On The Way' && (
                    <button
                      onClick={() => updateWorkerJobStatus(job.id, 'Arrived')}
                      className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">home</span>
                      Mark Arrived at Doorstep
                    </button>
                  )}

                  {job.status === 'Arrived' && (
                    <button
                      onClick={() => updateWorkerJobStatus(job.id, 'Service Started')}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">play_arrow</span>
                      Start Service
                    </button>
                  )}

                  {['In Progress', 'Service Started'].includes(job.status) && (
                    <button
                      onClick={() => updateWorkerJobStatus(job.id, 'Completed')}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">task_alt</span>
                      Mark Job Complete
                    </button>
                  )}

                  {job.status === 'Completed' && (
                    <span className="px-3 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 rounded-xl border border-emerald-200">
                      ✓ Completed & Verified
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
