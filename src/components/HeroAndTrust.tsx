import React, { useState } from 'react';
import { ArrowDownLeft } from 'lucide-react';

interface HeroAndTrustProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

const HERO_IMAGE_PATH = `${import.meta.env.BASE_URL}src/assets/images/hero_smartphone_dark_1797080309697.jpg`;

const CLIENT_LOGOS = [
  {
    name: 'نواپی',
    en: 'NovaPay',
    svg: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="22" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
        <path d="M8 14H20M14 9V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'ترابرآنلاین',
    en: 'Tarabar',
    svg: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
        <path d="M4 18L11 8L17 15L24 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="9" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'پارس‌کلود',
    en: 'ParsCloud',
    svg: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
        <polygon points="14,3 25,9.5 25,18.5 14,25 3,18.5 3,9.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="14" cy="14" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'فین‌تک سپهر',
    en: 'SepehrFin',
    svg: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="11" cy="14" r="6" stroke="currentColor" strokeWidth="2" />
        <circle cx="17" cy="14" r="6" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: 'پیک‌سریع',
    en: 'PeykFast',
    svg: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
        <path d="M5 14H23M16 7L23 14L16 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'رادین‌سیستم',
    en: 'RadinSys',
    svg: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
        <rect x="5" y="5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="16" y="5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="5" y="16" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="16" y="16" width="7" height="7" rx="1.5" fill="currentColor" />
      </svg>
    ),
  },
];

export const HeroAndTrust: React.FC<HeroAndTrustProps> = ({ onOpenAuth }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      {/* Full-Bleed Dark Hero Section */}
      <section
        id="hero"
        className="relative overflow-hidden bg-[#22252A] text-white"
      >
        {/* Background Atmospheric Image + Gradient Scrim */}
        {!imgError ? (
          <img
            src={HERO_IMAGE_PATH}
            alt="توسعه‌دهنده در حال مشاهده پوش نوتیفیکیشن روی گوشی هوشمند در محیط تاریک"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-40 select-none pointer-events-none"
          />
        ) : (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 35%, rgba(235,87,87,0.16), rgba(34,37,42,0.95) 68%)',
            }}
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#22252A]/85 via-[#22252A]/72 to-[#22252A]/95 pointer-events-none"
          aria-hidden="true"
        />

        {/* Center-Aligned Hero Content */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 py-24 sm:py-32 lg:py-36 text-center">
          <h1 className="max-w-3xl mx-auto text-balance font-light tracking-tight text-white text-[clamp(2.15rem,4.2vw,3.5rem)] leading-[1.3]">
            ارسال آنی و فوق‌العاده پایدار پوش نوتیفیکیشن
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-gray-300 font-normal leading-relaxed">
            زیرساخت ارسال نوتیفیکیشن چندپلتفرمی و مستقل، طراحی‌شده برای
            اپلیکیشن‌های حساس، پرترافیک و ماموریت‌محور.
          </p>

          {/* CTA Button Row */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:w-auto px-8 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-md"
            >
              شروع رایگان
            </button>
            <a
              href="#demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-medium text-white border border-white/40 hover:border-white hover:bg-white/10 rounded-lg transition-colors duration-150 whitespace-nowrap"
            >
              <span>تست در دموی زنده</span>
              <ArrowDownLeft className="w-4 h-4" />
            </a>
          </div>

          {/* Microcopy */}
          <p className="mt-6 text-xs sm:text-sm text-gray-400 tabular-nums">
            شروع رایگان تا ۱۰۰ دستگاه فعال • بدون نیاز به کارت بانکی
          </p>
        </div>
      </section>

      {/* Social Proof / Client Logo Strip */}
      <section className="bg-[#F7F8FA] border-b border-gray-200/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
          <p className="text-center text-xs sm:text-sm font-medium text-[#6B7280] mb-7">
            مورد اعتماد تیم‌های فنی و کسب‌وکارهای پیشرو
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.name}
                className="flex items-center gap-2.5 text-gray-400 hover:text-[#2D3138] transition-colors duration-150 select-none"
              >
                {client.svg}
                <span className="text-sm font-semibold tracking-tight whitespace-nowrap">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
