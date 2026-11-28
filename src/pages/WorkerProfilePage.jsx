import React from 'react';
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import RatingStars from '../components/common/RatingStars';

export default function WorkerProfilePage() {
  const { workerId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { categories, setCategoryForBooking, selectProfessional } = useApp();

  const categoryParam = searchParams.get('category') || 'electrician';
  const category = categories.find(c => c.id === categoryParam) || categories[0];

  // Find worker
  const worker = category.professionals.find(p => p.id === workerId) || category.professionals[0];

  const handleBookDirect = () => {
    setCategoryForBooking(category);
    selectProfessional(worker);
    navigate(`/book/${category.id}?worker=${worker.id}`);
  };

  const sampleReviews = [
    {
      author: "Pooja Hegde",
      date: "Aug 29, 2026",
      rating: 5,
      comment: `${worker.name} was very polite, arrived strictly on time, and finished the installation within 35 minutes. No mess left behind.`
    },
    {
      author: "Vikas Sethi",
      date: "Aug 15, 2026",
      rating: 5,
      comment: "Super professional work. Diagnosed a hidden electrical circuit fault that other technicians failed to fix. 10/10 recommended!"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link to={`/services/${category.id}`} className="hover:text-primary">{category.name}</Link>
        <span>/</span>
        <span className="font-bold text-gray-900">{worker.name}</span>
      </div>

      {/* Main Profile Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-5">
          <div className="relative">
            <img
              src={worker.avatar}
              alt={worker.name}
              className="w-24 h-24 rounded-3xl object-cover border-4 border-primary/20 shadow-md"
            />
            <span className="material-symbols-outlined fill absolute -bottom-2 -right-2 text-primary text-2xl bg-white rounded-full">
              verified
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-gray-900">{worker.name}</h1>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                ● Available Today
              </span>
            </div>
            <p className="text-xs font-semibold text-primary">{worker.badge} • {category.name} Specialist</p>
            <div className="flex items-center gap-2 pt-1">
              <RatingStars rating={worker.rating} size="text-sm" />
              <span className="text-xs text-gray-400">({worker.reviewsCount} customer reviews)</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
          <div>
            <span className="text-xs text-gray-400">Hourly Service Rate</span>
            <p className="text-2xl font-black text-gray-900 leading-none">₹{worker.hourlyRate}<span className="text-xs font-normal text-gray-500">/hr</span></p>
          </div>
          <button
            onClick={handleBookDirect}
            className="w-full sm:w-auto px-8 py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
          >
            Hire & Schedule Service
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: About & Skills & Reviews */}
        <div className="lg:col-span-8 space-y-6">
          {/* About Bio */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-gray-900">About the Professional</h3>
            <p className="text-xs text-gray-600 leading-relaxed">{worker.bio}</p>
          </div>

          {/* Core Specializations */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-gray-900">Skills & Specializations</h3>
            <div className="flex flex-wrap gap-2">
              {worker.skills.map((s, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl bg-surface-container text-xs font-semibold text-gray-800 border border-gray-200"
                >
                  ✓ {s}
                </span>
              ))}
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-base font-bold text-gray-900">Recent Customer Reviews</h3>
                <p className="text-xs text-gray-500 mt-0.5">Verified service completions</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-gray-900">{worker.rating}</span>
                <span className="text-xs text-gray-400"> / 5.0</span>
              </div>
            </div>

            <div className="space-y-4">
              {sampleReviews.map((rev, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-surface-container-low border border-gray-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-900">{rev.author}</span>
                    <span className="text-[11px] text-gray-400">{rev.date}</span>
                  </div>
                  <RatingStars rating={rev.rating} size="text-xs" />
                  <p className="text-xs text-gray-600 leading-relaxed">"{rev.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Key Stats & Trust Badges */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Performance Metrics</h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Field Experience</span>
                <span className="font-bold text-gray-900">{worker.experience}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Jobs Completed</span>
                <span className="font-bold text-gray-900">{worker.completedJobs}+</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Response Speed</span>
                <span className="font-bold text-emerald-600">~{worker.responseTime}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Background Check</span>
                <span className="font-bold text-emerald-600">Passed (100%)</span>
              </div>
            </div>
          </div>

          {/* Safety card */}
          <div className="bg-blue-50/70 rounded-3xl p-6 border border-primary/20 space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-xs">
              <span className="material-symbols-outlined text-lg">shield</span>
              HomeEase Protection Guarantee
            </div>
            <p className="text-[11px] text-gray-600 leading-relaxed">
              Every job booked through HomeEase with {worker.name} includes full damage insurance and a 30-day rework warranty.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
