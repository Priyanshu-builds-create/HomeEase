import React from 'react';

export default function RatingStars({ rating = 5, max = 5, size = "text-base", showNumber = true, interactive = false, onRate = null }) {
  const stars = [];

  for (let i = 1; i <= max; i++) {
    const isFilled = i <= Math.floor(rating);
    const isHalf = !isFilled && i <= Math.ceil(rating) && rating % 1 >= 0.3;

    stars.push(
      <button
        key={i}
        type="button"
        disabled={!interactive}
        onClick={() => interactive && onRate && onRate(i)}
        className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'} focus:outline-none`}
      >
        <span
          className={`material-symbols-outlined ${size} ${
            isFilled
              ? 'text-amber-400 fill'
              : isHalf
              ? 'text-amber-400'
              : 'text-gray-300'
          }`}
        >
          {isFilled ? 'star' : isHalf ? 'star_half' : 'star'}
        </span>
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-1">
      <div className="flex items-center text-amber-400">{stars}</div>
      {showNumber && (
        <span className="text-xs font-bold text-gray-700 ml-0.5">
          {typeof rating === 'number' ? rating.toFixed(1) : rating}
        </span>
      )}
    </div>
  );
}
