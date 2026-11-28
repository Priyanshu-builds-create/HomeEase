import React, { useState } from 'react';
import Modal from '../common/Modal';
import RatingStars from '../common/RatingStars';
import { useApp } from '../../context/AppContext';

export default function ReviewModal({ isOpen, onClose, booking }) {
  const { rateBooking } = useApp();
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!booking) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    rateBooking(booking.id, rating, feedback);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rate & Review Service">
      {submitted ? (
        <div className="text-center py-8 space-y-3">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
            <span className="material-symbols-outlined text-3xl">check_circle</span>
          </div>
          <h4 className="text-lg font-bold text-gray-900">Thank You For Your Feedback!</h4>
          <p className="text-xs text-gray-500">Your review helps maintain high quality across HomeEase.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center gap-4 bg-surface-container-low p-4 rounded-2xl">
            <img
              src={booking.professionalAvatar}
              alt={booking.professionalName}
              className="w-14 h-14 rounded-2xl object-cover border border-gray-200"
            />
            <div>
              <h4 className="text-sm font-bold text-gray-900">How was {booking.professionalName}?</h4>
              <p className="text-xs text-gray-500">{booking.serviceName} • {booking.subServiceName}</p>
            </div>
          </div>

          <div className="text-center space-y-2">
            <p className="text-xs font-semibold text-gray-700">Tap to rate your overall experience</p>
            <div className="flex justify-center py-2">
              <RatingStars
                rating={rating}
                size="text-3xl"
                showNumber={false}
                interactive={true}
                onRate={(val) => setRating(val)}
              />
            </div>
            <p className="text-xs font-bold text-primary">
              {rating === 5 && "Outstanding 5-Star Service!"}
              {rating === 4 && "Great Service, Very Satisfied"}
              {rating === 3 && "Average, Met Expectations"}
              {rating === 2 && "Below Average"}
              {rating === 1 && "Poor Experience"}
            </p>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1.5">
              Share details of your experience (Optional)
            </label>
            <textarea
              rows={3}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="e.g. Arrived on time, fixed the issue cleanly, highly recommended..."
              className="w-full text-xs p-3 rounded-2xl bg-surface-container border border-gray-200 focus:outline-none focus:border-primary placeholder:text-gray-400"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
            >
              Skip
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm"
            >
              Submit Review
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
