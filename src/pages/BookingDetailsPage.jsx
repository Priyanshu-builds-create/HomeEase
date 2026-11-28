import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function BookingDetailsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { bookingDraft, updateSchedule, updateAddress } = useApp();

  const [dateOption, setDateOption] = useState(bookingDraft.date || 'Tomorrow, Sep 6');
  const [timeSlot, setTimeSlot] = useState(bookingDraft.timeSlot || '10:00 AM');

  const [addressForm, setAddressForm] = useState({
    fullName: bookingDraft.address.fullName || 'Priyanshu',
    phone: bookingDraft.address.phone || '+91 98765 43210',
    houseNo: bookingDraft.address.houseNo || 'Flat 402, Sunshine Heights',
    area: bookingDraft.address.area || 'Sector 62',
    city: bookingDraft.address.city || 'Noida, Delhi NCR',
    pincode: bookingDraft.address.pincode || '201301',
    instructions: bookingDraft.address.instructions || ''
  });

  const availableDates = [
    { label: 'Today', day: 'Sep 5', val: 'Today, Sep 5' },
    { label: 'Tomorrow', day: 'Sep 6', val: 'Tomorrow, Sep 6' },
    { label: 'Sunday', day: 'Sep 7', val: 'Sunday, Sep 7' },
    { label: 'Monday', day: 'Sep 8', val: 'Monday, Sep 8' }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:30 PM', '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'
  ];

  const handleProceedToCheckout = (e) => {
    e.preventDefault();
    updateSchedule(dateOption, timeSlot);
    updateAddress(addressForm);
    navigate('/checkout');
  };

  const subtotal = bookingDraft.subServices.reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Progress Steps Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div className="flex items-center gap-2 text-primary font-bold text-xs sm:text-sm">
            <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs">✓</span>
            <span>1. Service Selected</span>
          </div>
          <div className="h-0.5 flex-1 bg-primary mx-4"></div>
          <div className="flex items-center gap-2 text-primary font-bold text-xs sm:text-sm">
            <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs">2</span>
            <span>2. Schedule & Address</span>
          </div>
          <div className="h-0.5 flex-1 bg-gray-200 mx-4"></div>
          <div className="flex items-center gap-2 text-gray-400 font-bold text-xs sm:text-sm">
            <span className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs">3</span>
            <span>3. Review & Pay</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleProceedToCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Date, Time & Address */}
        <div className="lg:col-span-8 space-y-6">
          {/* Date Picker */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-2xl">calendar_today</span>
              <h2 className="text-base sm:text-lg font-bold text-gray-900">1. Select Appointment Date</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {availableDates.map((d) => (
                <button
                  key={d.val}
                  type="button"
                  onClick={() => setDateOption(d.val)}
                  className={`p-4 rounded-2xl border text-center transition-all ${
                    dateOption === d.val
                      ? 'bg-primary text-white border-primary shadow-md'
                      : 'bg-surface-container-low border-gray-200 text-gray-800 hover:bg-surface-container'
                  }`}
                >
                  <p className="text-xs font-black uppercase tracking-wider">{d.label}</p>
                  <p className={`text-xs mt-0.5 ${dateOption === d.val ? 'text-blue-100' : 'text-gray-500'}`}>{d.day}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Time Slot Picker */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-2xl">schedule</span>
              <h2 className="text-base sm:text-lg font-bold text-gray-900">2. Select Arrival Time Slot</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTimeSlot(slot)}
                  className={`py-3 px-3 rounded-2xl text-xs font-bold border transition-all text-center ${
                    timeSlot === slot
                      ? 'bg-primary text-white border-primary shadow-md'
                      : 'bg-surface-container-low border-gray-200 text-gray-800 hover:bg-surface-container'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Address & Contact Details */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-2xl">home_pin</span>
              <h2 className="text-base sm:text-lg font-bold text-gray-900">3. Service Location & Contact</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Contact Person Name</label>
                <input
                  type="text"
                  required
                  value={addressForm.fullName}
                  onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Contact Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={addressForm.phone}
                  onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">House / Flat / Building No.</label>
              <input
                type="text"
                required
                value={addressForm.houseNo}
                onChange={(e) => setAddressForm({ ...addressForm, houseNo: e.target.value })}
                placeholder="e.g. Flat 402, Sunshine Heights"
                className="w-full px-3.5 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Street / Area / Landmark</label>
                <input
                  type="text"
                  required
                  value={addressForm.area}
                  onChange={(e) => setAddressForm({ ...addressForm, area: e.target.value })}
                  placeholder="e.g. Sector 62"
                  className="w-full px-3.5 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">City</label>
                <input
                  type="text"
                  required
                  value={addressForm.city}
                  onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Pincode</label>
                <input
                  type="text"
                  required
                  value={addressForm.pincode}
                  onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Special Instructions for Professional (Optional)</label>
              <textarea
                rows={2}
                value={addressForm.instructions}
                onChange={(e) => setAddressForm({ ...addressForm, instructions: e.target.value })}
                placeholder="e.g. Please bring a high ladder / Ring the secondary doorbell..."
                className="w-full px-3.5 py-2.5 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Right Sticky Order Summary Card */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 shadow-md space-y-5 sticky top-24">
          <div>
            <h3 className="text-base font-bold text-gray-900">Selected Services</h3>
            <p className="text-xs text-primary font-semibold mt-0.5">{bookingDraft.category.title}</p>
          </div>

          {/* Sub-services list */}
          <div className="space-y-2 py-3 border-y border-gray-100 text-xs">
            {bookingDraft.subServices.map(s => (
              <div key={s.id} className="flex justify-between text-gray-700">
                <span className="font-medium truncate pr-2">• {s.name}</span>
                <span className="font-bold shrink-0">₹{s.price}</span>
              </div>
            ))}
          </div>

          {/* Professional Assigned */}
          {bookingDraft.professional && (
            <div className="p-3 rounded-2xl bg-surface-container-low border border-gray-200 flex items-center gap-3">
              <img
                src={bookingDraft.professional.avatar}
                alt={bookingDraft.professional.name}
                className="w-10 h-10 rounded-xl object-cover border border-primary/20"
              />
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-gray-900 truncate">{bookingDraft.professional.name}</p>
                <p className="text-[11px] text-emerald-600 font-semibold">★ {bookingDraft.professional.rating} Assigned Expert</p>
              </div>
            </div>
          )}

          {/* Schedule Snapshot */}
          <div className="text-xs space-y-1 bg-blue-50/50 p-3 rounded-2xl border border-primary/15">
            <div className="flex items-center gap-1.5 text-primary font-bold">
              <span className="material-symbols-outlined text-sm">event</span>
              {dateOption} at {timeSlot}
            </div>
            <p className="text-[11px] text-gray-500">Free cancellation up to 2 hours before arrival.</p>
          </div>

          {/* Subtotal */}
          <div className="flex items-center justify-between text-sm font-bold text-gray-900 pt-1">
            <span>Estimated Subtotal:</span>
            <span className="text-lg font-black text-primary">₹{subtotal}</span>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
          >
            Continue to Review & Pay
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </form>
    </div>
  );
}
