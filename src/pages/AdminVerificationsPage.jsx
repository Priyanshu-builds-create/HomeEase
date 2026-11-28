import React from 'react';
import { useApp } from '../context/AppContext';
import AdminLayout from '../components/layout/AdminLayout';
import StatusBadge from '../components/common/StatusBadge';

export default function AdminVerificationsPage() {
  const { verificationQueue, approveWorkerVerification, rejectWorkerVerification } = useApp();

  return (
    <AdminLayout role="admin">
      <div className="space-y-6 max-w-6xl">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Worker Document & ID Verification</h1>
          <p className="text-xs text-gray-500 mt-1">Review government ID documents, trade licenses, and background clearance before activating worker profiles.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {verificationQueue.map((v) => (
            <div key={v.id} className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div>
                  <h3 className="text-base font-bold text-gray-900">{v.name}</h3>
                  <p className="text-xs font-semibold text-indigo-600">{v.trade} • {v.experience}</p>
                </div>
                <StatusBadge status={v.status} />
              </div>

              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span className="text-gray-400">Application ID:</span>
                  <span className="font-mono font-bold text-gray-900">{v.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">City / Region:</span>
                  <span className="font-medium text-gray-900">{v.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Submitted Docs:</span>
                  <span className="font-medium text-gray-900">{v.documentType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Applied Date:</span>
                  <span className="font-medium text-gray-900">{v.appliedDate}</span>
                </div>
              </div>

              {v.status === 'Pending' ? (
                <div className="flex gap-2 pt-2 border-t border-gray-100">
                  <button
                    onClick={() => approveWorkerVerification(v.id)}
                    className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs"
                  >
                    ✓ Approve & Activate Pro
                  </button>
                  <button
                    onClick={() => rejectWorkerVerification(v.id)}
                    className="flex-1 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold"
                  >
                    ✕ Reject Application
                  </button>
                </div>
              ) : (
                <div className="pt-2 border-t border-gray-100 text-center text-xs font-bold text-gray-500">
                  Application Decision Logged: <strong className={v.status === 'Approved' ? 'text-emerald-600' : 'text-rose-600'}>{v.status}</strong>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
