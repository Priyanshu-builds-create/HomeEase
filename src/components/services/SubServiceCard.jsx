import React from 'react';
import { useApp } from '../../context/AppContext';

export default function SubServiceCard({ subService, isSelected, onToggle, onBookInstant }) {
  return (
    <div
      className={`group rounded-3xl border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
        isSelected
          ? 'bg-blue-50/50 border-primary shadow-md ring-2 ring-primary/20'
          : 'bg-white border-gray-200/80 hover:border-primary/40 hover:shadow-lg shadow-xs'
      }`}
    >
      <div>
        {/* Package Image Header */}
        <div className="relative h-40 w-full overflow-hidden bg-gray-100">
          <img
            src={subService.image || "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=80"}
            alt={subService.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            {subService.popular ? (
              <span className="px-2.5 py-1 rounded-full bg-indigo-600/90 backdrop-blur-xs text-white text-[10px] font-extrabold tracking-wider uppercase shadow-xs">
                ★ Most Popular
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-xs text-white text-[10px] font-bold">
                Standard Solution
              </span>
            )}
            <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-gray-900 text-xs font-black shadow-xs">
              ₹{subService.price}
            </span>
          </div>

          {/* Bottom Overlay Info */}
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-white font-medium">
            <span className="flex items-center gap-1 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-md">
              <span className="material-symbols-outlined text-xs text-amber-300">schedule</span>
              {subService.time}
            </span>
            <span className="flex items-center gap-1 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-md text-amber-300 font-bold">
              ★ {subService.rating}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-2">
          <h4 className="text-sm font-black text-gray-900 group-hover:text-primary transition-colors leading-tight">
            {subService.name}
          </h4>
          <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
            {subService.description}
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 pb-5 pt-2 border-t border-gray-100/80 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onToggle(subService)}
          className={`flex-1 py-2.5 px-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            isSelected
              ? 'bg-primary text-white shadow-sm'
              : 'bg-surface-container hover:bg-surface-container-high text-gray-800'
          }`}
        >
          <span className="material-symbols-outlined text-base">
            {isSelected ? 'check_circle' : 'add_circle'}
          </span>
          {isSelected ? 'Selected' : 'Add to Package'}
        </button>
        {onBookInstant && (
          <button
            type="button"
            onClick={() => onBookInstant(subService)}
            className="py-2.5 px-3.5 rounded-2xl bg-gray-900 hover:bg-black text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            Book Now
          </button>
        )}
      </div>
    </div>
  );
}

