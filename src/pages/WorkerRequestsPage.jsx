import React from 'react';
import { useApp } from '../context/AppContext';
import AdminLayout from '../components/layout/AdminLayout';
import StatusBadge from '../components/common/StatusBadge';

export default function WorkerRequestsPage() {
  const { workerJobs, acceptWorkerJob } = useApp();

  return (
    <AdminLayout role="worker">
      <div className="space-y-6 max-w-5xl">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Live Booking Requests</h1>
          <p className="text-xs text-gray-500 mt-1">Accept or decline upcoming home repair jobs within your assigned zone.</p>
        </div>

        <div className="space-y-4">
          {workerJobs.map((job) => (
            <div key={job.id} className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div>
                  <h3 className="text-base font-bold text-gray-900">{job.serviceTitle}</h3>
                  <p className="text-xs text-gray-500">From {job.customerName} • {job.distance}</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-gray-900">₹{job.amount}</span>
                  <StatusBadge status={job.status} className="ml-2" />
                </div>
              </div>

              <div className="text-xs text-gray-600 space-y-1">
                <p>📍 Location: <strong>{job.address}</strong></p>
                <p>⏰ Slot: <strong>{job.scheduledTime}</strong></p>
                <p>📞 Contact: <strong>{job.customerPhone}</strong></p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                {job.status === 'Pending Acceptance' ? (
                  <button
                    onClick={() => acceptWorkerJob(job.id)}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs"
                  >
                    Accept Job
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-600">✓ Accepted</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
