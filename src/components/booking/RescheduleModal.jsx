import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';

export default function RescheduleModal({ isOpen, onClose, booking }) {
  const { rescheduleBooking } = useApp();
  const [selectedDate, setSelectedDate] = useState('Tomorrow, Sep 6');
  const [selectedSlot, setSelectedSlot] = useState('11:00 AM');
  const [confirmed, setConfirmed] = useState(false);

  if (!booking) return null;

  const dates = [
    { label: 'Today', sub: 'Sep 5', val: 'Today, Sep 5' },
    { label: 'Tomorrow', sub: 'Sep 6', val: 'Tomorrow, Sep 6' },
    { label: 'Sunday', sub: 'Sep 7', val: 'Sunday, Sep 7' },
    { label: 'Monday', sub: 'Sep 8', val: 'Monday, Sep 8' }
  ];

  const slots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'
  ];

  const handleConfirm = (e) => {
    e.preventDefault();
    rescheduleBooking(booking.id, selectedDate, selectedSlot);
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      onClose();
    }, 1200);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reschedule Appointment">
      {confirmed ? (
        <div className="text-center py-6 space-y-2">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-2xl">event_available</span>
          </div>
          <h4 className="text-base font-bold text-gray-900">Rescheduled Successfully!</h4>
          <p className="text-xs text-gray-500">Your appointment is now booked for {selectedDate} at {selectedSlot}.</p>
        </div>
      ) : (
        <form onSubmit={handleConfirm} className="space-y-5">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-2">Select New Date</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {dates.map((d) => (
                <button
                  key={d.val}
                  type="button"
                  onClick={() => setSelectedDate(d.val)}
                  className={`p-2.5 rounded-2xl border text-center transition-all ${
                    selectedDate === d.val
                      ? 'bg-primary text-white border-primary shadow-xs'
                      : 'bg-surface-container-low border-gray-200 text-gray-800 hover:bg-surface-container'
                  }`}
                >
                  <p className="text-xs font-bold">{d.label}</p>
                  <p className={`text-[10px] ${selectedDate === d.val ? 'text-blue-100' : 'text-gray-500'}`}>{d.sub}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-2">Select New Time Slot</label>
            <div className="grid grid-cols-3 gap-2">
              {slots.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSlot(s)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                    selectedSlot === s
                      ? 'bg-primary text-white border-primary shadow-xs'
                      : 'bg-surface-container-low border-gray-200 text-gray-700 hover:bg-surface-container'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm"
            >
              Confirm Reschedule
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
