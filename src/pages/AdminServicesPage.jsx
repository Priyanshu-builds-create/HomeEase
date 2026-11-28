import React from 'react';
import { useApp } from '../context/AppContext';
import AdminLayout from '../components/layout/AdminLayout';

export default function AdminServicesPage() {
  const { categories, notify } = useApp();

  const handleAddService = () => {
    notify('Service category creation dialog initialized. In mock mode.', 'info');
  };

  const handleConfigure = (categoryName) => {
    notify(`Editing pricing & packages configuration for ${categoryName}.`, 'info');
  };

  return (
    <AdminLayout role="admin">
      <div className="space-y-6 max-w-6xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-900">Services & Categories Management</h1>
            <p className="text-xs text-gray-500 mt-1">Control active service catalogs, pricing baselines, and sub-service packages.</p>
          </div>
          <button
            onClick={handleAddService}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-2xl shadow-xs flex items-center gap-1 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Add New Service
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((c) => (
            <div key={c.id} className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-xl">{c.icon}</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{c.name}</h3>
                  <p className="text-[11px] text-gray-400">{c.subServices.length} Sub-packages • Starts at ₹{c.startingPrice}</p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-gray-600 bg-surface-container-low p-3 rounded-2xl">
                {c.subServices.map((sub) => (
                  <div key={sub.id} className="flex justify-between">
                    <span className="truncate pr-2">{sub.name}</span>
                    <span className="font-bold text-gray-900 shrink-0">₹{sub.price}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Active
                </span>
                <button
                  onClick={() => handleConfigure(c.name)}
                  className="text-indigo-600 font-bold hover:underline"
                >
                  Configure →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

