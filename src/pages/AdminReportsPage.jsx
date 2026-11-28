import React from 'react';
import AdminLayout from '../components/layout/AdminLayout';

export default function AdminReportsPage() {
  const financialSummary = [
    { title: "Gross Marketplace Value", amount: "₹4,12,900", sub: "+24% vs last month" },
    { title: "Platform Commission (15%)", amount: "₹61,935", sub: "Net Revenue" },
    { title: "Worker Payouts Released", amount: "₹3,50,965", sub: "100% On-time" },
    { title: "Refunds / Rework Credits", amount: "₹1,240", sub: "0.3% Refund Rate" }
  ];

  return (
    <AdminLayout role="admin">
      <div className="space-y-8 max-w-6xl">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Financial Reports & Performance Analytics</h1>
          <p className="text-xs text-gray-500 mt-1">Platform revenue, commission earnings, category GMV distribution, and satisfaction metrics.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {financialSummary.map((f, i) => (
            <div key={i} className="bg-white rounded-3xl p-5 border border-gray-200 shadow-xs space-y-2">
              <span className="text-xs font-bold text-gray-500">{f.title}</span>
              <p className="text-2xl font-black text-gray-900">{f.amount}</p>
              <p className="text-[11px] font-semibold text-emerald-600">{f.sub}</p>
            </div>
          ))}
        </div>

        {/* Category Performance Breakdown */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-5">
          <h3 className="text-base font-bold text-gray-900">Revenue Contribution by Category</h3>
          <div className="space-y-4 text-xs">
            {[
              { name: "Cleaning Services", pct: 32, rev: "₹1,32,120", color: "bg-blue-600" },
              { name: "Electrician Services", pct: 28, rev: "₹1,15,600", color: "bg-emerald-600" },
              { name: "Plumbing Services", pct: 18, rev: "₹74,320", color: "bg-indigo-600" },
              { name: "Painting Services", pct: 12, rev: "₹49,500", color: "bg-amber-600" },
              { name: "Carpenter & Handyman", pct: 10, rev: "₹41,360", color: "bg-purple-600" }
            ].map((cat, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className="text-gray-800">{cat.name} ({cat.pct}%)</span>
                  <span className="text-gray-900 font-bold">{cat.rev}</span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${cat.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
