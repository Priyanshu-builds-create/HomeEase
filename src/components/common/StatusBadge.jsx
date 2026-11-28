import React from 'react';

export default function StatusBadge({ status, className = "" }) {
  const getBadgeStyle = () => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
      case 'accepted':
      case 'approved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20';
      case 'on the way':
        return 'bg-sky-50 text-sky-700 border-sky-200 ring-sky-600/20';
      case 'arrived':
        return 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20';
      case 'in progress':
      case 'service started':
      case 'active':
        return 'bg-blue-50 text-blue-700 border-blue-200 ring-blue-600/20';
      case 'completed':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200 ring-indigo-600/20';
      case 'pending':
      case 'pending acceptance':
        return 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-600/20';
      case 'cancelled':
      case 'rejected':
        return 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-600/20';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200 ring-gray-600/20';
    }
  };

  const getDotColor = () => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
      case 'accepted':
      case 'approved':
        return 'bg-emerald-500';
      case 'on the way':
        return 'bg-sky-500 animate-pulse';
      case 'arrived':
        return 'bg-amber-500 animate-bounce';
      case 'in progress':
      case 'service started':
      case 'active':
        return 'bg-blue-500 animate-pulse';
      case 'completed':
        return 'bg-indigo-500';
      case 'pending':
      case 'pending acceptance':
        return 'bg-amber-500';
      case 'cancelled':
      case 'rejected':
        return 'bg-rose-500';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ring-1 ring-inset ${getBadgeStyle()} ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${getDotColor()}`}></span>
      {status}
    </span>
  );
}
