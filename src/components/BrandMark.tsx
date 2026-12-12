import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'light',
  size = 'md',
}) => {
  const isDark = variant === 'dark';
  const iconSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconSize}
        aria-hidden="true"
      >
        <rect
          width="32"
          height="32"
          rx="7"
          fill={isDark ? 'rgba(255,255,255,0.08)' : '#FFF1F1'}
        />
        {/* Minimalist cloud + push signal arcs */}
        <path
          d="M10.5 22.5H21.2C23.57 22.5 25.5 20.62 25.5 18.3C25.5 16.17 23.89 14.42 21.8 14.15C21.22 11.49 18.84 9.5 16 9.5C12.82 9.5 10.22 11.98 10.02 15.11C8.05 15.44 6.5 17.14 6.5 19.18C6.5 21.02 8.29 22.5 10.5 22.5Z"
          stroke={isDark ? '#FFFFFF' : '#2D3138'}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 14.2V19.2"
          stroke="#EB5757"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M13.6 16.5L16 14.1L18.4 16.5"
          stroke="#EB5757"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        dir="ltr"
        className={`${textSize} font-bold tracking-tight ${
          isDark ? 'text-white' : 'text-[#2D3138]'
        }`}
      >
        RCM
      </span>
    </span>
  );
};
