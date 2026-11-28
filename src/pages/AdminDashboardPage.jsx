import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import AdminLayout from '../components/layout/AdminLayout';
import StatusBadge from '../components/common/StatusBadge';
import { adminAPI } from '../services/api';

export default function AdminDashboardPage() {
  const { bookings, verificationQueue, approveWorkerVerification, rejectWorkerVerification } = useApp();
  const [liveStats, setLiveStats] = useState(null);

  useEffect(() => {
    adminAPI.getStats()
      .then(res => {
        if (res.success && res.data) {
          setLiveStats(res.data);
        }
      })
      .catch(e => console.warn('[Admin Stats Notice]:', e.message));
  }, [bookings.length]);

  const totalGMV = bookings.reduce((sum, b) => sum + (b.amount || 0), 0);
  const activeBookingsCount = bookings.filter(b => 
    ['Confirmed', 'Accepted', 'On The Way', 'Arrived', 'In Progress', 'Service Started'].includes(b.status)
  ).length;

  const kpis = [
    { label: "Total Platform GMV", value: liveStats?.totalGMV || `₹${(totalGMV + 284500).toLocaleString('en-IN')}`, change: "+18.2% this month", icon: "payments", color: "text-emerald-600 bg-emerald-50" },
    { label: "Active Bookings", value: `${liveStats?.activeBookings ?? activeBookingsCount}`, change: "Real-time dispatch", icon: "receipt_long", color: "text-blue-600 bg-blue-50" },
    { label: "Verified Professionals", value: liveStats?.verifiedPros || "128 Pros", change: `${verificationQueue.filter(v => v.status === 'Pending').length} Pending Approval`, icon: "engineering", color: "text-amber-600 bg-amber-50" },
    { label: "Customer CSAT", value: liveStats?.csat || "4.87 / 5", change: "98.4% Satisfaction Rate", icon: "stars", color: "text-indigo-600 bg-indigo-50" }
  ];

  return (
    <AdminLayout role="admin">
      <div className="space-y-8 max-w-6xl">
        {/* Welcome Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-2">
              <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
              HomeEase Central Command
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Welcome back, Admin 👋
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Live overview of marketplace transactions, dispatch operations, and partner verifications.
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              to="/admin/verifications"
              className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">verified_user</span>
              Verify Partners ({verificationQueue.filter(v => v.status === 'Pending').length})
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500">{kpi.label}</span>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold ${kpi.color}`}>
                  <span className="material-symbols-outlined text-xl">{kpi.icon}</span>
                </div>
              </div>
              <div>
                <p className="text-2xl font-black text-gray-900">{kpi.value}</p>
                <p className="text-[11px] font-semibold text-emerald-600 mt-0.5">{kpi.change}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Recent Bookings Table */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h2 className="text-base font-bold text-gray-900">Recent Platform Bookings</h2>
                <p className="text-xs text-gray-500">Live order stream across categories</p>
              </div>
              <Link to="/admin/bookings" className="text-xs font-bold text-indigo-600 hover:underline">
                View All →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase text-[10px]">
                    <th className="py-2.5">Booking ID</th>
                    <th className="py-2.5">Service</th>
                    <th className="py-2.5">Professional</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-gray-700">
                  {bookings.slice(0, 5).map((b) => (
                    <tr key={b.id} className="hover:bg-gray-50/70 transition-colors">
                      <td className="py-3 font-mono font-bold text-gray-900">#{b.id}</td>
                      <td className="py-3">
                        <p className="font-semibold text-gray-900">{b.serviceName}</p>
                        <p className="text-[10px] text-gray-400 truncate max-w-[140px]">{b.subServiceName}</p>
                      </td>
                      <td className="py-3 font-medium">{b.professionalName}</td>
                      <td className="py-3">
                        <StatusBadge status={b.status} />
                      </td>
                      <td className="py-3 text-right font-black text-gray-900">₹{b.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Partner Verification Quick Card */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">Verification Queue</h2>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                {verificationQueue.filter(v => v.status === 'Pending').length} Pending
              </span>
            </div>

            <div className="space-y-3">
              {verificationQueue.map((v) => (
                <div key={v.id} className="p-3.5 rounded-2xl bg-surface-container-low border border-gray-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-gray-900">{v.name}</p>
                      <p className="text-[11px] text-gray-500">{v.trade} • {v.experience}</p>
                    </div>
                    <StatusBadge status={v.status} />
                  </div>
                  <p className="text-[10px] text-gray-400 font-mono">Docs: {v.documentType}</p>

                  {v.status === 'Pending' && (
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => approveWorkerVerification(v.id)}
                        className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => rejectWorkerVerification(v.id)}
                        className="flex-1 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 text-[11px] font-bold"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
