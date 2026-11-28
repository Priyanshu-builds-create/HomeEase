import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/layout/AdminLayout';
import { useApp } from '../context/AppContext';
import { adminAPI } from '../services/api';

export default function AdminUsersPage() {
  const { notify } = useApp();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getUsers()
      .then(res => {
        if (res.success && res.data) {
          setUsers(res.data);
        }
      })
      .catch(e => console.warn('[Admin Users Notice]:', e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleExportCSV = () => {
    notify('Exporting user & partner directory to CSV...', 'info');
  };

  const sampleUsers = [
    { id: 'USR-101', name: 'Priyanshu', email: 'priyanshu@example.com', role: 'Consumer', bookings: 5, joined: 'Aug 2026', status: 'Active' },
    { id: 'USR-102', name: 'Ananya Mehra', email: 'ananya@gmail.com', role: 'Consumer', bookings: 12, joined: 'May 2026', status: 'Active' },
    { id: 'USR-103', name: 'Vikram Sharma', email: 'vikram.elec@homeease.com', role: 'Worker Pro', bookings: 184, joined: 'Jan 2025', status: 'Verified' },
    { id: 'USR-104', name: 'Rajesh Sharma', email: 'rajesh.plumb@homeease.com', role: 'Worker Pro', bookings: 310, joined: 'Feb 2025', status: 'Verified' },
    { id: 'USR-105', name: 'Karan Singhal', email: 'karan.s@outlook.com', role: 'Consumer', bookings: 3, joined: 'Jun 2026', status: 'Active' }
  ];

  const displayUsers = users.length > 0 ? users : sampleUsers;

  return (
    <AdminLayout role="admin">
      <div className="space-y-6 max-w-6xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-900">User & Partner Directory</h1>
            <p className="text-xs text-gray-500 mt-1">Manage platform consumers, verified workers, and administrative access.</p>
          </div>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-2xl shadow-xs transition-colors"
          >
            Export User Data (CSV)
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase text-[10px]">
                <th className="py-3">User ID</th>
                <th className="py-3">Name & Email</th>
                <th className="py-3">Role</th>
                <th className="py-3">Total Activity</th>
                <th className="py-3">Member Since</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {displayUsers.map((u) => (
                <tr key={u.id || u._id} className="hover:bg-gray-50/70">
                  <td className="py-3.5 font-mono font-bold text-gray-900">#{u.id ? (u.id.toString().length > 10 ? u.id.toString().slice(-6).toUpperCase() : u.id) : 'USR'}</td>
                  <td className="py-3.5">
                    <p className="font-bold text-gray-900">{u.name}</p>
                    <p className="text-[11px] text-gray-400">{u.email}</p>
                  </td>
                  <td className="py-3.5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      u.role === 'Worker Pro' ? 'bg-emerald-50 text-emerald-700' : (u.role === 'Admin' ? 'bg-indigo-50 text-indigo-700' : 'bg-blue-50 text-blue-700')
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3.5 font-bold text-gray-900">{u.bookings || 0} Bookings</td>
                  <td className="py-3.5">{u.joined || 'Sep 2026'}</td>
                  <td className="py-3.5">
                    <span className="text-emerald-600 font-bold">● {u.status || 'Active'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
