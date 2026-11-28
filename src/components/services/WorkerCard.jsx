import React from 'react';
import { useNavigate } from 'react-router-dom';
import RatingStars from '../common/RatingStars';
import { useApp } from '../../context/AppContext';

export default function WorkerCard({ worker, categoryId, onSelectWorker }) {
  const navigate = useNavigate();
  const { selectProfessional, setCategoryForBooking } = useApp();

  const handleBookNow = () => {
    selectProfessional(worker);
    setCategoryForBooking(categoryId);
    navigate(`/book/${categoryId}?worker=${worker.id}`);
  };

  const handleViewProfile = () => {
    navigate(`/workers/${worker.id}?category=${categoryId}`);
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Top Header with Avatar & Badge */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <img
                src={worker.avatar}
                alt={worker.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-primary/20 shadow-sm"
              />
              {worker.verified && (
                <span
                  className="material-symbols-outlined fill absolute -bottom-1.5 -right-1.5 text-primary text-xl bg-white rounded-full"
                  title="Verified Professional"
                >
                  verified
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900 group-hover:text-primary transition-colors">
                  {worker.name}
                </h3>
              </div>
              <p className="text-xs text-primary font-semibold mt-0.5">{worker.badge || "Verified Pro"}</p>
              <div className="mt-1 flex items-center gap-2">
                <RatingStars rating={worker.rating} size="text-sm" />
                <span className="text-xs text-gray-400">({worker.reviewsCount} reviews)</span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs text-gray-500 font-medium">Starting at</span>
            <p className="text-lg font-black text-gray-900 leading-none mt-0.5">₹{worker.hourlyRate}<span className="text-xs font-normal text-gray-500">/hr</span></p>
            <span className="inline-block mt-1.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              ⚡ {worker.responseTime || '15 mins'}
            </span>
          </div>
        </div>

        {/* Bio / Description */}
        <p className="text-xs text-gray-600 mt-4 line-clamp-2 leading-relaxed">
          {worker.bio}
        </p>

        {/* Skills Pills */}
        {worker.skills && (
          <div className="flex flex-wrap gap-1.5 mt-3.5">
            {worker.skills.map((skill, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-surface-container text-gray-700"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-gray-100 text-center">
          <div className="bg-surface-container-low rounded-xl py-2 px-3">
            <p className="text-[11px] text-gray-500 font-medium">Experience</p>
            <p className="text-xs font-bold text-gray-900">{worker.experience}</p>
          </div>
          <div className="bg-surface-container-low rounded-xl py-2 px-3">
            <p className="text-[11px] text-gray-500 font-medium">Completed</p>
            <p className="text-xs font-bold text-gray-900">{worker.completedJobs}+ Jobs</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2 mt-5 pt-2">
        <button
          onClick={handleViewProfile}
          className="py-2.5 px-3 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors"
        >
          View Profile
        </button>
        <button
          onClick={handleBookNow}
          className="py-2.5 px-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm hover:shadow transition-all flex items-center justify-center gap-1"
        >
          Book Now
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
