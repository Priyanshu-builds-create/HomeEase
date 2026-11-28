import React from 'react';

export default function FilterSidebar({
  selectedRating,
  setSelectedRating,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  onReset
}) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl">tune</span>
          <h3 className="text-sm font-bold text-gray-900">Filter Pros</h3>
        </div>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-primary hover:underline"
        >
          Reset All
        </button>
      </div>

      {/* Sort By */}
      <div>
        <label className="text-xs font-bold text-gray-700 block mb-2">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full text-xs font-medium bg-surface-container border border-gray-200 rounded-xl px-3 py-2 text-gray-800 focus:outline-none focus:border-primary"
        >
          <option value="rating">Highest Rated (Default)</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="experience">Most Experienced</option>
        </select>
      </div>

      {/* Minimum Rating */}
      <div>
        <label className="text-xs font-bold text-gray-700 block mb-2.5">Customer Rating</label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'All Ratings', value: 0 },
            { label: '★ 4.0 & above', value: 4.0 },
            { label: '★ 4.5 & above', value: 4.5 },
            { label: '★ 4.8 & above', value: 4.8 }
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setSelectedRating(item.value)}
              className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                selectedRating === item.value
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'bg-surface-container text-gray-700 border-transparent hover:border-gray-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="text-xs font-bold text-gray-700 block mb-2.5">Hourly Budget</label>
        <div className="space-y-2">
          {[
            { label: 'All Budgets', value: 'all' },
            { label: 'Under ₹300/hr', value: 'under-300' },
            { label: '₹300 - ₹400/hr', value: '300-400' },
            { label: 'Above ₹400/hr', value: 'above-400' }
          ].map((item) => (
            <label
              key={item.value}
              className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                priceRange === item.value
                  ? 'bg-blue-50/50 border-primary text-primary font-bold'
                  : 'bg-surface-container-low border-transparent hover:bg-surface-container text-gray-700'
              }`}
            >
              <span>{item.label}</span>
              <input
                type="radio"
                name="priceRange"
                value={item.value}
                checked={priceRange === item.value}
                onChange={() => setPriceRange(item.value)}
                className="text-primary focus:ring-primary h-3.5 w-3.5"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Safety Badges */}
      <div className="pt-4 border-t border-gray-100 bg-emerald-50/50 -mx-6 -mb-6 p-6 rounded-b-3xl">
        <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold">
          <span className="material-symbols-outlined text-emerald-600 text-lg">verified_user</span>
          HomeEase Pro Standard
        </div>
        <p className="text-[11px] text-emerald-700/80 mt-1 leading-relaxed">
          Every professional undergoes police verification, technical skills assessment, and insurance coverage.
        </p>
      </div>
    </div>
  );
}
