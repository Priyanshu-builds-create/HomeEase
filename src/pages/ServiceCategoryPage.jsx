import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import SubServiceCard from '../components/services/SubServiceCard';
import WorkerCard from '../components/services/WorkerCard';
import FilterSidebar from '../components/services/FilterSidebar';

export default function ServiceCategoryPage() {
  const { category: categorySlug } = useParams();
  const navigate = useNavigate();
  const {
    categories,
    bookingDraft,
    setCategoryForBooking,
    toggleSubService,
    selectProfessional
  } = useApp();

  // Find active category
  const activeCategory = useMemo(() => {
    return categories.find(c => c.id === categorySlug) || categories[0];
  }, [categories, categorySlug]);

  // Filters state
  const [selectedRating, setSelectedRating] = useState(0);
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [selectedSubTab, setSelectedSubTab] = useState('all');

  const handleResetFilters = () => {
    setSelectedRating(0);
    setPriceRange('all');
    setSortBy('rating');
  };

  // Filter & Sort Professionals
  const filteredWorkers = useMemo(() => {
    let list = [...(activeCategory.professionals || [])];

    if (selectedRating > 0) {
      list = list.filter(w => w.rating >= selectedRating);
    }

    if (priceRange === 'under-300') {
      list = list.filter(w => w.hourlyRate <= 300);
    } else if (priceRange === '300-400') {
      list = list.filter(w => w.hourlyRate > 300 && w.hourlyRate <= 400);
    } else if (priceRange === 'above-400') {
      list = list.filter(w => w.hourlyRate > 400);
    }

    if (sortBy === 'price-low') {
      list.sort((a, b) => a.hourlyRate - b.hourlyRate);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.hourlyRate - a.hourlyRate);
    } else if (sortBy === 'experience') {
      list.sort((a, b) => parseInt(b.experience) - parseInt(a.experience));
    } else {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [activeCategory, selectedRating, priceRange, sortBy]);

  // Check which sub-services are selected in draft
  const isSubServiceSelected = (sub) => {
    return bookingDraft.subServices.some(s => s.id === sub.id);
  };

  const handleBookSelectedPackage = () => {
    setCategoryForBooking(activeCategory);
    navigate(`/book/${activeCategory.id}`);
  };

  const handleBookSingleService = (subService) => {
    setCategoryForBooking(activeCategory);
    if (!isSubServiceSelected(subService)) {
      toggleSubService(subService);
    }
    navigate(`/book/${activeCategory.id}`);
  };

  return (
    <div className="pb-20 space-y-10">
      {/* Category Hero Banner */}
      <section className="bg-gradient-to-b from-blue-50/80 via-white to-surface-container-low border-b border-gray-200/80 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to="/services/electrician" className="hover:text-primary">Services</Link>
            <span>/</span>
            <span className="font-bold text-gray-900">{activeCategory.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                <span className="material-symbols-outlined text-base">{activeCategory.icon}</span>
                {activeCategory.badge || "100% Guaranteed"}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
                {activeCategory.title}
              </h1>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl leading-relaxed">
                {activeCategory.subtitle} {activeCategory.description}
              </p>

              {/* Badges row */}
              <div className="flex flex-wrap gap-4 pt-2 text-xs text-gray-700">
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="material-symbols-outlined text-emerald-600 text-base">verified</span>
                  Verified Experts
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="material-symbols-outlined text-primary text-base">schedule</span>
                  30-Min Rapid Arrival
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="material-symbols-outlined text-indigo-600 text-base">published_with_changes</span>
                  30-Day Free Rework
                </span>
              </div>
            </div>

            {/* Quick Service Summary & Book Button */}
            <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-md">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="text-xs font-bold text-gray-500 uppercase">Selected Services</span>
                <span className="text-xs font-bold text-primary px-2 py-0.5 rounded-full bg-blue-50">
                  {bookingDraft.subServices.length} Selected
                </span>
              </div>
              <div className="py-3 space-y-1 text-xs text-gray-700">
                {bookingDraft.subServices.map(s => (
                  <div key={s.id} className="flex justify-between font-medium">
                    <span className="truncate pr-2">• {s.name}</span>
                    <span className="font-bold shrink-0">₹{s.price}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-gray-900">Total Est. Price:</span>
                <span className="text-lg font-black text-primary">
                  ₹{bookingDraft.subServices.reduce((sum, s) => sum + s.price, 0)}
                </span>
              </div>
              <button
                onClick={handleBookSelectedPackage}
                className="w-full py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                Proceed to Schedule
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Switcher Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/services/${cat.id}`}
              onClick={() => setCategoryForBooking(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition-all border ${
                activeCategory.id === cat.id
                  ? 'bg-primary text-white border-primary shadow-sm'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-base">{cat.icon}</span>
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Sub-Services Packages Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">
            Popular {activeCategory.name} Packages & Solutions
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Choose individual repairs or bundle packages for full home maintenance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeCategory.subServices.map((sub) => (
            <SubServiceCard
              key={sub.id}
              subService={sub}
              isSelected={isSubServiceSelected(sub)}
              onToggle={() => toggleSubService(sub)}
              onBookInstant={() => handleBookSingleService(sub)}
            />
          ))}
        </div>
      </section>

      {/* Professionals Listing with Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="mb-6">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">
            Choose Your Certified {activeCategory.name} Expert
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Showing {filteredWorkers.length} available professionals in Delhi NCR with instant availability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Filters Column */}
          <div className="lg:col-span-4 sticky top-24">
            <FilterSidebar
              selectedRating={selectedRating}
              setSelectedRating={setSelectedRating}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              sortBy={sortBy}
              setSortBy={setSortBy}
              onReset={handleResetFilters}
            />
          </div>

          {/* Workers Column */}
          <div className="lg:col-span-8 space-y-4">
            {filteredWorkers.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-gray-200">
                <span className="material-symbols-outlined text-4xl text-gray-400 mb-2">person_search</span>
                <h4 className="text-base font-bold text-gray-800">No professionals match your filters</h4>
                <p className="text-xs text-gray-500 mt-1 mb-4">Try relaxing your price range or minimum rating criteria.</p>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredWorkers.map((worker) => (
                  <WorkerCard
                    key={worker.id}
                    worker={worker}
                    categoryId={activeCategory.id}
                    onSelectWorker={() => selectProfessional(worker)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
