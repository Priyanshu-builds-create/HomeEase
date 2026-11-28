import React from 'react';

export default function Logo({
  variant = 'full', // 'full' | 'iconOnly' | 'badge'
  size = 'md',      // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  theme = 'dark',   // 'dark' (for white/light bg) | 'light' (for dark/blue bg)
  showTagline = true,
  className = ''
}) {
  // Pixel sizing mapping
  const iconSizes = {
    xs: 'w-7 h-7',
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  const textSizes = {
    xs: 'text-sm',
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-4xl'
  };

  const taglineSizes = {
    xs: 'text-[7px] tracking-wider',
    sm: 'text-[8px] tracking-widest',
    md: 'text-[9.5px] tracking-widest',
    lg: 'text-[11px] tracking-widest',
    xl: 'text-[13px] tracking-widest'
  };

  const IconSVG = (
    <svg
      viewBox="0 0 500 370"
      className={`${iconSizes[size] || iconSizes.md} shrink-0 transition-transform duration-300 group-hover:scale-105`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hLeftGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0062b8"/>
          <stop offset="100%" stopColor="#0088cc"/>
        </linearGradient>
        <linearGradient id="hRightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38b449"/>
          <stop offset="100%" stopColor="#60c030"/>
        </linearGradient>
        <linearGradient id="hBarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0088cc"/>
          <stop offset="100%" stopColor="#48ba3c"/>
        </linearGradient>
      </defs>

      {/* Circular 5-Service Arch */}
      {/* 1. Plumbing - Blue (Bottom Left) */}
      <path d="M 124 235 A 175 175 0 0 1 144 146 L 191 185 A 115 115 0 0 0 178 235 Z" fill="#0077c8" />
      {/* 2. Tool / Wrench - Cyan/Teal (Top Left) */}
      <path d="M 148 141 A 175 175 0 0 1 230 83 L 243 144 A 115 115 0 0 0 195 181 Z" fill="#00a896" />
      {/* 3. Cleaning - Green (Top Center) */}
      <path d="M 236 82 A 175 175 0 0 1 316 93 L 297 151 A 115 115 0 0 0 247 144 Z" fill="#5bb82f" />
      {/* 4. Electrical - Amber/Yellow (Top Right) */}
      <path d="M 322 96 A 175 175 0 0 1 391 161 L 343 197 A 115 115 0 0 0 302 153 Z" fill="#f5a623" />
      {/* 5. Painting - Orange/Red (Bottom Right) */}
      <path d="M 395 167 A 175 175 0 0 1 405 242 L 345 237 A 115 115 0 0 0 346 202 Z" fill="#f05a28" />

      {/* Segment Icons */}
      {/* Tap Icon */}
      <g transform="translate(142, 175) scale(0.65)" fill="#ffffff">
        <path d="M12 4V1L8 1V4H4V7H12C14.2 7 16 8.8 16 11V13H13V16H19V13H18V11C18 7.7 15.3 5 12 4ZM8 19C8 20.7 9.3 22 11 22C12.7 22 14 20.7 14 19C14 17.5 11 14 11 14C11 14 8 17.5 8 19Z"/>
      </g>
      {/* Wrench Icon */}
      <g transform="translate(178, 115) scale(0.68) rotate(-25)" fill="#ffffff">
        <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.6C.4 7 .9 10 2.9 12c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.3z"/>
      </g>
      {/* Cleaning Bucket */}
      <g transform="translate(252, 90) scale(0.68)" fill="#ffffff">
        <path d="M19.4 10l-1.4-1.4L13 13.6V3h-2v10.6L6 8.6 4.6 10l7.4 7.4 7.4-7.4z M4 20h16v2H4z"/>
        <circle cx="12" cy="7" r="1.5"/>
      </g>
      {/* Electric Plug */}
      <g transform="translate(325, 115) scale(0.68)" fill="#ffffff">
        <path d="M16 7V3h-2v4h-4V3H8v4C6.9 7 6 7.9 6 9v3.5L9.5 16v5h5v-5l3.5-3.5V9c0-1.1-.9-2-2-2z"/>
        <path d="M12.5 10.5h-1.5l1-2h-2l-1 3.5h1.5l-1 2.5z" fill="#f5a623"/>
      </g>
      {/* Paint Roller */}
      <g transform="translate(355, 178) scale(0.68)" fill="#ffffff">
        <path d="M19 4V2H5v6h14V6h1v5h-8v3H9c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2h-1v-1h8c1.1 0 2-.9 2-2V5c0-.6-.4-1-1-1h-1z"/>
      </g>

      {/* House Roof and Chimney */}
      <path d="M 265 140 L 375 228 L 360 240 L 350 232 L 350 300 L 330 300 L 330 216 L 265 164 L 200 216 L 200 300 L 180 300 L 180 232 L 170 240 L 155 228 Z" fill={theme === 'light' ? '#ffffff' : '#0d2948'} />
      <path d="M 315 170 L 335 170 L 335 198 L 315 182 Z" fill={theme === 'light' ? '#ffffff' : '#0d2948'} />
      <g fill={theme === 'light' ? '#ffffff' : '#0d2948'}>
        <rect x="253" y="196" width="10" height="10" rx="1"/>
        <rect x="267" y="196" width="10" height="10" rx="1"/>
        <rect x="253" y="210" width="10" height="10" rx="1"/>
        <rect x="267" y="210" width="10" height="10" rx="1"/>
      </g>

      {/* The H Figure (Two People Joining Hands) */}
      <circle cx="230" cy="225" r="11" fill="#0077c8"/>
      <path d="M 221 241 C 221 241 230 238 239 241 L 239 315 L 221 315 Z" fill="url(#hLeftGrad)"/>
      <circle cx="300" cy="225" r="11" fill="#46b93a"/>
      <path d="M 291 241 C 291 241 300 238 309 241 L 309 315 L 291 315 Z" fill="url(#hRightGrad)"/>
      <rect x="238" y="262" width="54" height="18" rx="3" fill="url(#hBarGrad)"/>

      {/* Protective Cradling Hand */}
      <path d="M 148 275 C 160 325 210 348 265 348 C 320 348 375 320 388 260 C 375 295 330 330 265 330 C 205 330 162 298 148 275 Z" fill={theme === 'light' ? '#ffffff' : '#0d2948'} />
    </svg>
  );

  if (variant === 'iconOnly') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {IconSVG}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {IconSVG}
      <div className="flex flex-col">
        <div className="flex items-baseline">
          <span className={`font-black tracking-tight leading-none ${textSizes[size] || textSizes.md} ${
            theme === 'light' ? 'text-white' : 'text-[#0d2948]'
          }`}>
            Home
          </span>
          <span className={`font-black tracking-tight leading-none ${textSizes[size] || textSizes.md} text-[#2baa47] ml-0.5`}>
            Ease
          </span>
        </div>
        {showTagline && (
          <span className={`font-extrabold uppercase mt-0.5 whitespace-nowrap ${taglineSizes[size] || taglineSizes.md} ${
            theme === 'light' ? 'text-blue-200' : 'text-primary'
          }`}>
            Services That Make Life Easy
          </span>
        )}
      </div>
    </div>
  );
}
