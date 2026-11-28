import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import AdminLayout from '../components/layout/AdminLayout';
import StatusBadge from '../components/common/StatusBadge';

export default function AdminBookingsPage() {
  const { bookings } = useApp();
  const [filterStatus, setFilterStatus] = useState('All');

  const filtered = filterStatus === 'All'
    ? bookings
    : bookings.filter(b => b.status.toLowerCase() === filterStatus.toLowerCase());

  return (
    <AdminLayout role="admin">
      <div className="space-y-6 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900">All System Bookings</h1>
            <p className="text-xs text-gray-500 mt-1">Audit and manage all customer appointments and dispatch logs.</p>
          </div>

          <div className="flex gap-1.5 bg-white p-1.5 rounded-2xl border border-gray-200 overflow-x-auto">
            {['All', 'Confirmed', 'On The Way', 'Arrived', 'In Progress', 'Completed', 'Cancelled'].map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  filterStatus === s
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase text-[10px]">
                <th className="py-3">Booking ID</th>
                <th className="py-3">Service & Package</th>
                <th className="py-3">Professional</th>
                <th className="py-3">Date & Slot</th>
                <th className="py-3">Status</th>
                <th className="py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="py-3.5 font-mono font-bold text-gray-900">#{b.id}</td>
                  <td className="py-3.5">
                    <p className="font-bold text-gray-900">{b.serviceName}</p>
                    <p className="text-[11px] text-gray-500">{b.subServiceName}</p>
                  </td>
                  <td className="py-3.5 font-medium">{b.professionalName}</td>
                  <td className="py-3.5">{b.date}</td>
                  <td className="py-3.5">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="py-3.5 text-right font-black text-gray-900">₹{b.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
