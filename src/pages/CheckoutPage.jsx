import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Modal from '../components/common/Modal';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const {
    bookingDraft,
    calculatePricing,
    applyPromoCode,
    removePromoCode,
    confirmCurrentBooking
  } = useApp();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const pricing = calculatePricing();

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput.trim());
    setPromoMessage(res);
    if (!res.success) {
      setTimeout(() => setPromoMessage(null), 3000);
    }
  };

  const handleConfirmOrder = async () => {
    setIsProcessing(true);
    try {
      const booking = await confirmCurrentBooking();
      setConfirmedBooking(booking);
      setShowConfirmModal(true);
    } catch (e) {
      console.warn('[Checkout Order Notice]:', e);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Step Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div className="flex items-center gap-2 text-primary font-bold text-xs sm:text-sm">
            <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs">✓</span>
            <span>1. Services</span>
          </div>
          <div className="h-0.5 flex-1 bg-primary mx-4"></div>
          <div className="flex items-center gap-2 text-primary font-bold text-xs sm:text-sm">
            <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs">✓</span>
            <span>2. Schedule</span>
          </div>
          <div className="h-0.5 flex-1 bg-primary mx-4"></div>
          <div className="flex items-center gap-2 text-primary font-bold text-xs sm:text-sm">
            <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs">3</span>
            <span>3. Review & Confirm</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Booking Review & Payment Selection */}
        <div className="lg:col-span-8 space-y-6">
          {/* Booking Overview Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Your Booking Summary</h2>
                <p className="text-xs text-primary font-semibold">{bookingDraft.category.title}</p>
              </div>
              <Link
                to={`/book/${bookingDraft.category.id}`}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">edit</span>
                Edit Details
              </Link>
            </div>

            {/* Selected items list */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Booked Services</p>
              {bookingDraft.subServices.map(s => (
                <div key={s.id} className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low border border-gray-100">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">{s.name}</h4>
                    <p className="text-[11px] text-gray-500">{s.time} • Standard Warranty Included</p>
                  </div>
                  <span className="text-xs font-black text-gray-900">₹{s.price}</span>
                </div>
              ))}
            </div>

            {/* Schedule & Location summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-blue-50/60 border border-primary/20 space-y-1">
                <span className="text-[11px] font-bold text-primary flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">calendar_month</span>
                  Scheduled Arrival
                </span>
                <p className="text-xs font-black text-gray-900">{bookingDraft.date}</p>
                <p className="text-xs text-gray-600">Slot: {bookingDraft.timeSlot}</p>
              </div>

              <div className="p-4 rounded-2xl bg-surface-container-low border border-gray-200 space-y-1">
                <span className="text-[11px] font-bold text-gray-700 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  Service Address
                </span>
                <p className="text-xs font-bold text-gray-900 truncate">{bookingDraft.address.fullName} ({bookingDraft.address.phone})</p>
                <p className="text-[11px] text-gray-500 truncate">
                  {bookingDraft.address.houseNo}, {bookingDraft.address.area}, {bookingDraft.address.city}
                </p>
              </div>
            </div>

            {/* Assigned Professional */}
            {bookingDraft.professional && (
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <img
                    src={bookingDraft.professional.avatar}
                    alt={bookingDraft.professional.name}
                    className="w-12 h-12 rounded-2xl object-cover border-2 border-emerald-300"
                  />
                  <div>
                    <p className="text-xs font-black text-gray-900">{bookingDraft.professional.name}</p>
                    <p className="text-[11px] text-emerald-800 font-semibold">★ {bookingDraft.professional.rating} ({bookingDraft.professional.reviewsCount} reviews) • {bookingDraft.professional.experience}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  Assigned
                </span>
              </div>
            )}
          </div>

          {/* Payment Method Selector */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-2xl">account_balance_wallet</span>
              <h2 className="text-base font-bold text-gray-900">Select Payment Method</h2>
            </div>

            <div className="space-y-3">
              {[
                { id: 'UPI', label: 'Instant UPI (Google Pay, PhonePe, Paytm, BHIM)', badge: 'Recommended (Fast & Secure)', icon: 'qr_code_scanner' },
                { id: 'CARD', label: 'Credit or Debit Card (Visa, Mastercard, RuPay)', badge: 'Instant Confirmation', icon: 'credit_card' },
                { id: 'COD', label: 'Cash / Pay After Service Completion', badge: 'Pay to Professional directly', icon: 'payments' }
              ].map((m) => (
                <label
                  key={m.id}
                  className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === m.id
                      ? 'bg-blue-50/60 border-primary ring-2 ring-primary/20 shadow-xs'
                      : 'bg-surface-container-low border-gray-200 hover:bg-surface-container'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`material-symbols-outlined text-xl ${paymentMethod === m.id ? 'text-primary' : 'text-gray-400'}`}>
                      {m.icon}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-gray-900">{m.label}</p>
                      <p className="text-[10px] text-gray-500">{m.badge}</p>
                    </div>
                  </div>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={m.id}
                    checked={paymentMethod === m.id}
                    onChange={() => setPaymentMethod(m.id)}
                    className="text-primary focus:ring-primary h-4 w-4"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Promo Code & Price Breakdown */}
        <div className="lg:col-span-4 space-y-6 sticky top-24">
          {/* Promo Code Card */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Have a Promo Code?</h3>
            {bookingDraft.promoCode ? (
              <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-600 text-lg">local_offer</span>
                  <div>
                    <p className="text-xs font-bold text-emerald-900">{bookingDraft.promoCode}</p>
                    <p className="text-[10px] text-emerald-700">₹{bookingDraft.discountAmount} discount applied</p>
                  </div>
                </div>
                <button
                  onClick={removePromoCode}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="e.g. HOMEEASE50"
                  className="flex-1 px-3 py-2 text-xs bg-surface-container rounded-xl border border-gray-200 focus:outline-none focus:border-primary uppercase"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Apply
                </button>
              </form>
            )}

            {promoMessage && !promoMessage.success && (
              <p className="text-xs text-rose-600 font-semibold">{promoMessage.message}</p>
            )}
            <p className="text-[11px] text-gray-400">Try code: <span className="font-bold text-gray-700">HOMEEASE50</span> or <span className="font-bold text-gray-700">FIRST100</span></p>
          </div>

          {/* Price Summary Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 shadow-md space-y-4">
            <h3 className="text-base font-bold text-gray-900">Price Breakdown</h3>

            <div className="space-y-2.5 text-xs text-gray-600 border-b border-gray-100 pb-4">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-gray-900">₹{pricing.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Safety & Platform Fee</span>
                <span className="font-bold text-gray-900">₹{pricing.platformFee}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes & GST (5%)</span>
                <span className="font-bold text-gray-900">₹{pricing.taxes}</span>
              </div>
              {pricing.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Promo Discount</span>
                  <span>- ₹{pricing.discount}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-base font-black text-gray-900 pt-1">
              <span>Grand Total:</span>
              <span className="text-2xl text-primary font-black">₹{pricing.total}</span>
            </div>

            <button
              type="button"
              disabled={isProcessing}
              onClick={handleConfirmOrder}
              className="w-full py-4 rounded-2xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <span className="material-symbols-outlined text-lg animate-spin">progress_activity</span>
                  Confirming Booking...
                </>
              ) : (
                <>
                  Confirm Booking (₹{pricing.total})
                  <span className="material-symbols-outlined text-base">check_circle</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-gray-400 text-center">
              By confirming, you agree to HomeEase's cancellation terms.
            </p>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmedBooking && (
        <Modal
          isOpen={showConfirmModal}
          onClose={() => navigate('/dashboard/bookings')}
          title="Booking Confirmed!"
        >
          <div className="text-center py-4 space-y-5">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner animate-bounce">
              <span className="material-symbols-outlined text-3xl">verified</span>
            </div>

            <div>
              <h3 className="text-xl font-black text-gray-900">Your Appointment is Confirmed!</h3>
              <p className="text-xs text-gray-500 mt-1">
                Booking ID: <span className="font-mono font-bold text-gray-900">{confirmedBooking.id}</span>
              </p>
            </div>

            {/* OTP Security Box */}
            <div className="bg-surface-container-low p-4 rounded-2xl border border-gray-200 text-center space-y-1">
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Service Start Security PIN
              </span>
              <p className="text-2xl font-black font-mono tracking-widest text-primary">
                {confirmedBooking.bookingOtp}
              </p>
              <p className="text-[10px] text-gray-400">
                Share this 4-digit PIN with {confirmedBooking.professionalName} when they arrive.
              </p>
            </div>

            {/* Summary Details */}
            <div className="text-left text-xs bg-gray-50 p-4 rounded-2xl space-y-2 text-gray-600">
              <div className="flex justify-between">
                <span>Service:</span>
                <span className="font-bold text-gray-900 truncate max-w-[200px]">{confirmedBooking.subServiceName}</span>
              </div>
              <div className="flex justify-between">
                <span>Scheduled Time:</span>
                <span className="font-bold text-gray-900">{confirmedBooking.date}</span>
              </div>
              <div className="flex justify-between">
                <span>Assigned Pro:</span>
                <span className="font-bold text-gray-900">{confirmedBooking.professionalName}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Amount:</span>
                <span className="font-black text-primary">₹{confirmedBooking.amount}</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="py-3 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
              >
                Back to Home
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard/bookings')}
                className="py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-md"
              >
                View My Bookings
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
