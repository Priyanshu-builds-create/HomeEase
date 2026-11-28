import React, { useState } from 'react';
import AdminLayout from '../components/layout/AdminLayout';
import { useApp } from '../context/AppContext';

export default function WorkerSchedulePage() {
  const { bookings, updateBookingStatus, notify } = useApp();
  const [selectedTab, setSelectedTab] = useState('upcoming');
  const [selectedDay, setSelectedDay] = useState('all');

  // Days for the weekly quick picker
  const days = [
    { id: 'all', label: 'All Days', sub: 'Active' },
    { id: 'today', label: 'Today', sub: 'Oct 24' },
    { id: 'tomorrow', label: 'Tomorrow', sub: 'Oct 25' },
    { id: 'saturday', label: 'Saturday', sub: 'Oct 26' },
    { id: 'sunday', label: 'Sunday', sub: 'Oct 27' }
  ];

  // Schedule mock items enriched with real app bookings
  const scheduleItems = [
    {
      id: 'SCH-101',
      bookingId: 'ORD-902',
      customer: 'Amitabh Sharma',
      phone: '+91 98110 44321',
      service: 'Deep Kitchen Cleaning & Degreasing',
      date: 'Today, Oct 24',
      dayKey: 'today',
      time: '10:30 AM - 12:30 PM',
      duration: '2 hours',
      address: 'Tower 4, Flat 1202, Palm Heights, Sector 62, Noida',
      status: 'In Progress',
      payout: 850,
      notes: 'Please bring heavy degreasing agents for chimney exhaust.'
    },
    {
      id: 'SCH-102',
      bookingId: 'ORD-905',
      customer: 'Sunita Rao',
      phone: '+91 99201 55432',
      service: 'Inverter Split AC Jet Service (2 Units)',
      date: 'Today, Oct 24',
      dayKey: 'today',
      time: '03:00 PM - 04:30 PM',
      duration: '1.5 hours',
      address: 'B-14, Green Park Extension, New Delhi',
      status: 'Confirmed',
      payout: 998,
      notes: 'Customer requested foam wash specifically.'
    },
    {
      id: 'SCH-103',
      bookingId: 'ORD-911',
      customer: 'Rohit Aggarwal',
      phone: '+91 97188 33211',
      service: 'Bathroom Exhaust & Deep Scrubbing',
      date: 'Tomorrow, Oct 25',
      dayKey: 'tomorrow',
      time: '11:00 AM - 01:00 PM',
      duration: '2 hours',
      address: 'Flat 401, DLF Phase 2, Gurugram',
      status: 'Confirmed',
      payout: 699,
      notes: 'Gate code 4490 at entry security.'
    },
    {
      id: 'SCH-104',
      bookingId: 'ORD-918',
      customer: 'Meera Iyer',
      phone: '+91 98712 99014',
      service: 'Full Home Sanitization & Dusting',
      date: 'Saturday, Oct 26',
      dayKey: 'saturday',
      time: '09:00 AM - 01:00 PM',
      duration: '4 hours',
      address: 'Villa 12, Nirvana Country, Sector 50, Gurugram',
      status: 'Upcoming',
      payout: 2200,
      notes: 'Pet friendly products required.'
    },
    {
      id: 'SCH-105',
      bookingId: 'ORD-889',
      customer: 'Kavita Chawla',
      phone: '+91 98990 12345',
      service: 'Sofa Shampooing & Anti-Dustmite',
      date: 'Yesterday, Oct 23',
      dayKey: 'past',
      time: '02:00 PM - 03:30 PM',
      duration: '1.5 hours',
      address: 'C-78, South Extension Part 2, New Delhi',
      status: 'Completed',
      payout: 799,
      notes: 'Service finished on time. 5-star rating received.'
    }
  ];

  const filteredSchedule = scheduleItems.filter((item) => {
    if (selectedTab === 'upcoming' && item.status === 'Completed') return false;
    if (selectedTab === 'completed' && item.status !== 'Completed') return false;
    if (selectedDay !== 'all' && item.dayKey !== selectedDay) return false;
    return true;
  });

  const handleAction = (id, newStatus) => {
    notify(`Job status updated to "${newStatus}"!`, 'success');
  };

  return (
    <AdminLayout role="worker">
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2.5">
              <span className="material-symbols-outlined text-emerald-600 text-3xl">calendar_month</span>
              My Job Schedule
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage your upcoming service appointments, locations, and time allocations.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => notify('Calendar synced with your device!', 'success')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 text-xs font-bold hover:bg-gray-50 shadow-xs transition-colors"
            >
              <span className="material-symbols-outlined text-base">sync</span>
              Sync Calendar
            </button>
            <button
              onClick={() => notify('Availability settings saved!', 'success')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all"
            >
              <span className="material-symbols-outlined text-base">tune</span>
              Set Availability
            </button>
          </div>
        </div>

        {/* Quick Stats Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-card">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Today's Jobs</p>
            <p className="text-2xl font-black text-gray-900 mt-1">2 Bookings</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">1 In Progress · 1 Pending</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-card">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Est. Today Payout</p>
            <p className="text-2xl font-black text-emerald-600 mt-1">₹1,848</p>
            <p className="text-xs text-gray-500 font-medium mt-1">Direct deposit ready</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-card">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">This Week Jobs</p>
            <p className="text-2xl font-black text-gray-900 mt-1">9 Confirmed</p>
            <p className="text-xs text-indigo-600 font-semibold mt-1">₹8,450 total est.</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-card">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">On-Time Score</p>
            <p className="text-2xl font-black text-amber-500 mt-1">98.5%</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">★ Top Tier Partner</p>
          </div>
        </div>

        {/* Day Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {days.map((day) => (
            <button
              key={day.id}
              onClick={() => setSelectedDay(day.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all flex flex-col items-start min-w-[100px] border ${
                selectedDay === day.id
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <span>{day.label}</span>
              <span className={`text-[10px] font-medium ${selectedDay === day.id ? 'text-emerald-100' : 'text-gray-400'}`}>
                {day.sub}
              </span>
            </button>
          ))}
        </div>

        {/* Tabs: Upcoming vs Completed */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setSelectedTab('upcoming')}
            className={`pb-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              selectedTab === 'upcoming'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            Upcoming & Active ({scheduleItems.filter((i) => i.status !== 'Completed').length})
          </button>
          <button
            onClick={() => setSelectedTab('completed')}
            className={`pb-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              selectedTab === 'completed'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            Completed Jobs ({scheduleItems.filter((i) => i.status === 'Completed').length})
          </button>
        </div>

        {/* Job Cards List */}
        <div className="space-y-4">
          {filteredSchedule.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <span className="material-symbols-outlined text-5xl text-gray-300">event_busy</span>
              <h3 className="text-base font-bold text-gray-900 mt-3">No appointments found</h3>
              <p className="text-xs text-gray-500 mt-1">There are no bookings matching the selected day or filter.</p>
            </div>
          ) : (
            filteredSchedule.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-gray-200 p-5 md:p-6 shadow-card hover:border-emerald-200 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  {/* Left info */}
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                        job.status === 'In Progress'
                          ? 'bg-amber-100 text-amber-800 animate-pulse'
                          : job.status === 'Confirmed'
                          ? 'bg-blue-100 text-blue-800'
                          : job.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {job.status}
                      </span>
                      <span className="text-xs font-semibold text-gray-400">·</span>
                      <span className="text-xs font-bold text-gray-600">{job.bookingId}</span>
                      <span className="text-xs font-semibold text-gray-400">·</span>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        Payout: ₹{job.payout}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-black text-gray-900">{job.service}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 font-medium mt-1">
                        <span className="flex items-center gap-1.5 text-gray-900 font-bold">
                          <span className="material-symbols-outlined text-sm text-emerald-600">person</span>
                          {job.customer}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm text-gray-400">schedule</span>
                          {job.date} ({job.time})
                        </span>
                        <span className="flex items-center gap-1 text-gray-500">
                          <span className="material-symbols-outlined text-sm text-gray-400">timelapse</span>
                          {job.duration}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 text-xs text-gray-600 bg-surface-container-low p-3 rounded-xl">
                      <span className="material-symbols-outlined text-base text-gray-400 shrink-0 mt-0.5">location_on</span>
                      <span>{job.address}</span>
                    </div>

                    {job.notes && (
                      <p className="text-xs text-amber-900 bg-amber-50/80 p-2.5 rounded-lg border border-amber-200/60 font-medium flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm text-amber-600">info</span>
                        {job.notes}
                      </p>
                    )}
                  </div>

                  {/* Right actions */}
                  <div className="flex flex-row md:flex-col items-center md:items-end gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-gray-100">
                    <a
                      href={`tel:${job.phone}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 flex-1 md:flex-initial"
                    >
                      <span className="material-symbols-outlined text-base text-gray-500">call</span>
                      Call Customer
                    </a>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(job.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 flex-1 md:flex-initial"
                    >
                      <span className="material-symbols-outlined text-base text-emerald-600">navigation</span>
                      Navigate
                    </a>
                    {job.status === 'Confirmed' && (
                      <button
                        onClick={() => handleAction(job.id, 'In Progress')}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm flex-1 md:flex-initial"
                      >
                        <span className="material-symbols-outlined text-base">play_arrow</span>
                        Start Job
                      </button>
                    )}
                    {job.status === 'In Progress' && (
                      <button
                        onClick={() => handleAction(job.id, 'Completed')}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm flex-1 md:flex-initial"
                      >
                        <span className="material-symbols-outlined text-base">check_circle</span>
                        Complete Job
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
