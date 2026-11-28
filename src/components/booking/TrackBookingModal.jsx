import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import { bookingsAPI } from '../../services/api';

const TRACKING_STEPS = [
  { id: 'confirmed', label: 'Booking Confirmed', desc: 'Appointment locked & dispatch queued', icon: 'check_circle', keyStatus: ['Confirmed', 'Accepted', 'On The Way', 'Arrived', 'In Progress', 'Service Started', 'Completed'] },
  { id: 'assigned', label: 'Worker Assigned', desc: 'Certified professional assigned', icon: 'person_pin', keyStatus: ['Accepted', 'On The Way', 'Arrived', 'In Progress', 'Service Started', 'Completed'] },
  { id: 'on_the_way', label: 'Worker On The Way', desc: 'Technician is en-route to your location', icon: 'near_me', keyStatus: ['On The Way', 'Arrived', 'In Progress', 'Service Started', 'Completed'] },
  { id: 'arrived', label: 'Worker Arrived', desc: 'At your doorstep. Verify start PIN', icon: 'home', keyStatus: ['Arrived', 'In Progress', 'Service Started', 'Completed'] },
  { id: 'service_started', label: 'Service In Progress', desc: 'Repair / service currently underway', icon: 'engineering', keyStatus: ['In Progress', 'Service Started', 'Completed'] },
  { id: 'completed', label: 'Service Completed', desc: 'Work finished & verified', icon: 'task_alt', keyStatus: ['Completed'] }
];

export default function TrackBookingModal({ isOpen, onClose, booking }) {
  const [currentBooking, setCurrentBooking] = useState(booking);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  // Keep state synchronized with prop
  useEffect(() => {
    if (booking) {
      setCurrentBooking(booking);
    }
  }, [booking]);

  // Real-time polling: refresh booking every 3 seconds while modal is open
  useEffect(() => {
    if (!isOpen || !currentBooking?.id) return;

    const interval = setInterval(async () => {
      try {
        const res = await bookingsAPI.getById(currentBooking.id || currentBooking.bookingId);
        if (res.success && res.data) {
          setCurrentBooking(res.data);
          setLastRefreshed(new Date());
        }
      } catch (err) {
        // Fallback gracefully
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isOpen, currentBooking?.id, currentBooking?.bookingId]);

  if (!currentBooking) return null;

  // Determine current active step index
  const getActiveStepIndex = () => {
    const s = currentBooking.status;
    if (s === 'Completed') return 5;
    if (s === 'Service Started' || s === 'In Progress') return 4;
    if (s === 'Arrived') return 3;
    if (s === 'On The Way') return 2;
    if (s === 'Accepted') return 1;
    return 0; // Confirmed
  };

  const activeIndex = getActiveStepIndex();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Live Booking Tracking">
      <div className="space-y-6">
        {/* Top Header Card */}
        <div className="bg-surface-container-low p-4 rounded-2xl border border-gray-200 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-gray-500">#{currentBooking.id || currentBooking.bookingId}</span>
              <StatusBadge status={currentBooking.status} />
            </div>
            <h4 className="text-sm font-bold text-gray-900 mt-1">{currentBooking.serviceName}</h4>
            <p className="text-[11px] text-gray-500">{currentBooking.subServiceName}</p>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-bold text-gray-400 block uppercase">Scheduled</span>
            <p className="text-xs font-bold text-gray-900">{currentBooking.date}</p>
          </div>
        </div>

        {/* Assigned Technician Card */}
        <div className="bg-white p-4 rounded-2xl border border-primary/20 shadow-xs flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={currentBooking.professionalAvatar || "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80"}
              alt={currentBooking.professionalName}
              className="w-12 h-12 rounded-2xl object-cover border-2 border-primary/30"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h5 className="text-xs font-black text-gray-900">{currentBooking.professionalName || "Assigned Pro"}</h5>
                <span className="material-symbols-outlined text-xs text-primary">verified</span>
              </div>
              <p className="text-[11px] text-emerald-700 font-semibold">★ {currentBooking.professionalRating || 4.9} • Verified HomeEase Partner</p>
            </div>
          </div>

          {currentBooking.customerPhone && (
            <a
              href={`tel:${currentBooking.customerPhone}`}
              className="px-3 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold flex items-center gap-1 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">call</span>
              Call Pro
            </a>
          )}
        </div>

        {/* OTP Security Code */}
        {currentBooking.bookingOtp && currentBooking.status !== 'Completed' && (
          <div className="p-3.5 bg-blue-50/70 border border-primary/20 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-xl">key</span>
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase">Service Start PIN</p>
                <p className="text-xs text-gray-700">Share with technician upon doorstep arrival</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-xl bg-white border border-primary/30 text-primary font-mono text-lg font-black tracking-widest shadow-xs">
              {currentBooking.bookingOtp}
            </span>
          </div>
        )}

        {/* Step-by-Step Live Tracking Progress */}
        <div className="space-y-1">
          <div className="flex items-center justify-between pb-2">
            <h5 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Live Status Timeline</h5>
            <span className="text-[10px] text-gray-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Auto-updating live
            </span>
          </div>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
            {TRACKING_STEPS.map((step, idx) => {
              const isCompleted = idx < activeIndex;
              const isCurrent = idx === activeIndex;
              const isFuture = idx > activeIndex;

              return (
                <div key={step.id} className="relative flex items-start gap-3">
                  {/* Step Dot */}
                  <div
                    className={`absolute -left-6 top-0 w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                      isCompleted
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : isCurrent
                        ? 'bg-primary text-white ring-4 ring-primary/20 animate-pulse'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[11px]">
                      {isCompleted ? 'check' : step.icon}
                    </span>
                  </div>

                  {/* Step Info */}
                  <div className="flex-1">
                    <p className={`text-xs font-bold ${isCurrent ? 'text-primary' : isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                      {step.label}
                    </p>
                    <p className="text-[11px] text-gray-500 mt-0.5">{step.desc}</p>
                  </div>

                  {isCurrent && (
                    <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary font-bold text-[10px]">
                      Current Stage
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Close / Action Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold transition-colors shadow-xs"
          >
            Close Tracker
          </button>
        </div>
      </div>
    </Modal>
  );
}
