import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/common/StatusBadge';
import RatingStars from '../components/common/RatingStars';
import ReviewModal from '../components/booking/ReviewModal';
import RescheduleModal from '../components/booking/RescheduleModal';
import TrackBookingModal from '../components/booking/TrackBookingModal';

export default function ConsumerDashboardPage() {
  const navigate = useNavigate();
  const { bookings, cancelBooking, categories } = useApp();

  const [activeTab, setActiveTab] = useState('all');
  const [selectedReviewBooking, setSelectedReviewBooking] = useState(null);
  const [selectedRescheduleBooking, setSelectedRescheduleBooking] = useState(null);
  const [selectedTrackBooking, setSelectedTrackBooking] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter bookings
  const filteredBookings = bookings.filter(b => {
    if (activeTab === 'active') {
      if (b.status !== 'Confirmed' && b.status !== 'In Progress') return false;
    } else if (activeTab === 'completed') {
      if (b.status !== 'Completed') return false;
    } else if (activeTab === 'cancelled') {
      if (b.status !== 'Cancelled') return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        b.id.toLowerCase().includes(q) ||
        b.serviceName.toLowerCase().includes(q) ||
        b.subServiceName.toLowerCase().includes(q) ||
        b.professionalName.toLowerCase().includes(q)
      );
    }

    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">My Bookings</h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
              {bookings.length} Total
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Track active appointments, reschedule dates, and leave feedback for your technicians.
          </p>
        </div>

        <Link
          to="/services/electrician"
          className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-2xl shadow-sm transition-all flex items-center gap-1.5 shrink-0"
        >
          <span className="material-symbols-outlined text-sm">add_circle</span>
          Book New Service
        </Link>
      </div>

      {/* Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-3 rounded-3xl border border-gray-200 shadow-xs">
        {/* Tabs */}
        <div className="flex items-center gap-1 bg-surface-container p-1 rounded-2xl overflow-x-auto">
          {[
            { id: 'all', label: 'All Bookings' },
            { id: 'active', label: 'Active & Upcoming' },
            { id: 'completed', label: 'Completed' },
            { id: 'cancelled', label: 'Cancelled' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-primary shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative min-w-[220px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ID or service..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-surface-container rounded-xl border border-transparent focus:border-primary focus:bg-white focus:outline-none"
          />
          <span className="material-symbols-outlined absolute left-3 top-2 text-gray-400 text-base">search</span>
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 space-y-4">
            <div className="w-16 h-16 bg-blue-50 text-primary rounded-3xl flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-3xl">calendar_month</span>
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-800">No bookings found in this category</h3>
              <p className="text-xs text-gray-500 mt-1">Need help with home repairs, cleaning, or installations?</p>
            </div>
            <Link
              to="/services/electrician"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-2xl shadow-sm"
            >
              Explore Services
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-5"
            >
              {/* Card Header: ID, Status, Amount */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-primary flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined text-xl">home_repair_service</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-black text-gray-900">{booking.serviceName}</h3>
                      <span className="text-xs font-mono font-bold text-gray-400">#{booking.id}</span>
                    </div>
                    <p className="text-xs text-gray-500">{booking.subServiceName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <StatusBadge status={booking.status} />
                  <span className="text-sm font-black text-gray-900">₹{booking.amount}</span>
                </div>
              </div>

              {/* Card Body: Pro Info, Schedule, Address */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {/* Pro info */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low border border-gray-100">
                  <img
                    src={booking.professionalAvatar}
                    alt={booking.professionalName}
                    className="w-11 h-11 rounded-xl object-cover border border-primary/20"
                  />
                  <div>
                    <p className="font-bold text-gray-900">{booking.professionalName}</p>
                    <div className="flex items-center gap-1 text-[11px] text-gray-500">
                      <RatingStars rating={booking.professionalRating} size="text-xs" />
                      <span>Assigned Pro</span>
                    </div>
                  </div>
                </div>

                {/* Schedule */}
                <div className="p-3 rounded-2xl bg-surface-container-low border border-gray-100 space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs text-primary">calendar_month</span>
                    Date & Time
                  </span>
                  <p className="font-bold text-gray-900">{booking.date}</p>
                  <p className="text-[11px] text-gray-500">Payment: {booking.paymentMethod}</p>
                </div>

                {/* Address & OTP */}
                <div className="p-3 rounded-2xl bg-surface-container-low border border-gray-100 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs text-primary">pin_drop</span>
                      Address
                    </span>
                    {booking.status === 'Confirmed' && booking.bookingOtp && (
                      <span className="px-2 py-0.5 rounded-md bg-blue-100 text-primary font-mono font-bold text-[10px]">
                        PIN: {booking.bookingOtp}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-700 truncate">{booking.address}</p>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="flex flex-wrap items-center justify-between pt-2 gap-3">
                <div className="text-[11px] text-gray-400">
                  {booking.instructions && `Note: "${booking.instructions}"`}
                </div>

                <div className="flex items-center gap-2">
                  {booking.status !== 'Cancelled' && (
                    <button
                      onClick={() => setSelectedTrackBooking(booking)}
                      className="px-4 py-2 rounded-xl bg-blue-50 text-primary hover:bg-blue-100 text-xs font-bold transition-colors flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-sm">near_me</span>
                      Track Booking
                    </button>
                  )}

                  {['Confirmed', 'Accepted'].includes(booking.status) && (
                    <>
                      <button
                        onClick={() => cancelBooking(booking.id)}
                        className="px-4 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => setSelectedRescheduleBooking(booking)}
                        className="px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-gray-800 text-xs font-bold transition-colors"
                      >
                        Reschedule
                      </button>
                    </>
                  )}

                  {booking.status === 'Completed' && (
                    <button
                      onClick={() => setSelectedReviewBooking(booking)}
                      className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">reviews</span>
                      {booking.ratingGiven ? `Rated ★ ${booking.ratingGiven}` : 'Rate & Review'}
                    </button>
                  )}

                  {booking.status === 'Cancelled' && (
                    <button
                      onClick={() => navigate(`/services/${booking.serviceId || 'electrician'}`)}
                      className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold"
                    >
                      Book Again
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Live Track Booking Modal */}
      <TrackBookingModal
        isOpen={Boolean(selectedTrackBooking)}
        onClose={() => setSelectedTrackBooking(null)}
        booking={selectedTrackBooking}
      />

      {/* Review Modal */}
      <ReviewModal
        isOpen={Boolean(selectedReviewBooking)}
        onClose={() => setSelectedReviewBooking(null)}
        booking={selectedReviewBooking}
      />

      {/* Reschedule Modal */}
      <RescheduleModal
        isOpen={Boolean(selectedRescheduleBooking)}
        onClose={() => setSelectedRescheduleBooking(null)}
        booking={selectedRescheduleBooking}
      />
    </div>
  );
}
