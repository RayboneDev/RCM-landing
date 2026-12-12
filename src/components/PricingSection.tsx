import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface PricingSectionProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
  onOpenEnterprise: () => void;
}

const DEVICE_STEPS = [100, 1000, 5000, 10000, 25000, 50000, 100000, 250000, 500000];

function calculateMonthlyPrice(devices: number, annual: boolean): number {
  if (devices <= 100) return 0;
  // Transparent tiered Toman pricing per active device
  const baseMonthly = Math.round((devices / 1000) * 145000);
  return annual ? Math.round(baseMonthly * 0.8) : baseMonthly;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onOpenAuth,
  onOpenEnterprise,
}) => {
  const [annual, setAnnual] = useState(true);
  const [stepIdx, setStepIdx] = useState(3); // Default 10,000 active devices

  const activeDevices = DEVICE_STEPS[stepIdx];
  const estimatedPrice = calculateMonthlyPrice(activeDevices, annual);

  return (
    <section id="pricing" className="bg-white py-20 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Heading + Billing Cycle Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2D3138] text-balance">
              تعرفه‌های شفاف و متناسب با رشد واقعی شما
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6B7280] leading-relaxed">
              ارسال نوتیفیکیشن نامحدود است؛ تنها بر اساس تعداد دستگاه‌های فعال
              ماهانه هزینه پرداخت می‌کنید.
            </p>
          </div>

          <div className="inline-flex items-center p-1 bg-[#F7F8FA] border border-gray-200 rounded-lg self-start md:self-auto">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                !annual
                  ? 'bg-white text-[#2D3138] shadow-xs'
                  : 'text-[#6B7280] hover:text-[#2D3138]'
              }`}
            >
              پرداخت ماهانه
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                annual
                  ? 'bg-[#22252A] text-white'
                  : 'text-[#6B7280] hover:text-[#2D3138]'
              }`}
            >
              پرداخت سالانه (۲۰٪ تخفیف)
            </button>
          </div>
        </div>

        {/* Interactive Active Device Calculator Bar */}
        <div className="mb-10 bg-[#F7F8FA] border border-gray-200/80 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs sm:text-sm mb-3">
              <span className="font-semibold text-[#2D3138]">
                برآوردگر سریع هزینه بر اساس دستگاه‌های فعال ماهانه:
              </span>
              <span className="font-bold text-[#EB5757] tabular-nums">
                {activeDevices.toLocaleString('fa-IR')} دستگاه فعال
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={DEVICE_STEPS.length - 1}
              step={1}
              value={stepIdx}
              onChange={(e) => setStepIdx(Number(e.target.value))}
              aria-label="تعداد دستگاه‌های فعال ماهانه"
              className="w-full accent-[#EB5757] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#6B7280] mt-1.5 tabular-nums">
              <span>۱۰۰ دستگاه</span>
              <span>۱۰,۰۰۰</span>
              <span>۱۰۰,۰۰۰</span>
              <span>۵۰۰,۰۰۰ دستگاه</span>
            </div>
          </div>

          <div className="lg:w-72 lg:border-r lg:border-gray-200 lg:pr-6 flex items-center justify-between lg:flex-col lg:items-start gap-2">
            <span className="text-xs text-[#6B7280]">
              برآورد هزینه {annual ? 'ماهانه (با تخفیف سالانه)' : 'ماهانه'}:
            </span>
            <div className="text-xl sm:text-2xl font-bold text-[#2D3138] tabular-nums">
              {estimatedPrice === 0 ? (
                <span className="text-[#159A80]">رایگان دائمی</span>
              ) : (
                <>
                  {estimatedPrice.toLocaleString('fa-IR')}{' '}
                  <span className="text-xs font-normal text-[#6B7280]">
                    تومان / ماه
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 3 Pricing Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Tier 1: Free Starter */}
          <div className="bg-white border border-gray-200 rounded-xl p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#6B7280]">
                برای استارتاپ‌ها و تست کامل
              </p>
              <h3 className="mt-1.5 text-xl font-bold text-[#2D3138]">
                شروع رایگان
              </h3>
              <div className="mt-5 pb-5 border-b border-gray-100">
                <span className="text-3xl font-bold text-[#2D3138] tabular-nums">
                  ۰ تومان
                </span>
                <span className="text-xs text-[#6B7280] mr-2">
                  دائمی تا ۱۰۰ دستگاه فعال
                </span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-[#2D3138]">
                {[
                  'تا ۱۰۰ دستگاه فعال هم‌زمان رایگان',
                  'ارسال نامحدود پوش نوتیفیکیشن',
                  'دسترسی کامل به تمامی SDKها و REST API',
                  'پشتیبانی از دستگاه‌های بدون Google Play',
                  'بدون نیاز به وارد کردن کارت بانکی',
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1ABC9C] shrink-0 mt-1" />
                    <span className="text-[#6B7280]">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="mt-8 w-full py-3 text-sm font-semibold text-[#2D3138] bg-[#F7F8FA] hover:bg-gray-200/80 border border-gray-200 rounded-lg transition-colors cursor-pointer"
            >
              ساخت حساب رایگان
            </button>
          </div>

          {/* Tier 2: Growth / Pay-as-you-go */}
          <div className="bg-white border-2 border-[#EB5757] rounded-xl p-7 flex flex-col justify-between relative">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#EB5757]">
                  پیشنهاد برای تیم‌های در حال رشد
                </p>
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-[#2D3138]">
                حرفه‌ای و مقیاس‌پذیر
              </h3>
              <div className="mt-5 pb-5 border-b border-gray-100">
                <span className="text-3xl font-bold text-[#2D3138] tabular-nums">
                  {(annual ? 116000 : 145000).toLocaleString('fa-IR')}
                </span>
                <span className="text-xs text-[#6B7280] mr-2">
                  تومان به ازای هر ۱,۰۰۰ دستگاه فعال
                </span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  'مقیاس‌پذیری خودکار تا میلیون‌ها دستگاه',
                  'ارسال نامحدود پیام و تاپیک (Pub/Sub)',
                  'گزارش لحظه‌ای نرخ تحویل و وب‌هوک اختصاصی',
                  'اولویت بالا در صف ارسال میلی‌ثانیه‌ای',
                  'پشتیبانی فنی مستقیم از طریق تیکت و تلگرام',
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1ABC9C] shrink-0 mt-1" />
                    <span className="text-[#2D3138]">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="mt-8 w-full py-3 text-sm font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors cursor-pointer"
            >
              شروع رایگان و ارتقا در هر زمان
            </button>
          </div>

          {/* Tier 3: Enterprise */}
          <div className="bg-[#22252A] text-white border border-gray-800 rounded-xl p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#1ABC9C]">
                برای بانک‌ها، فین‌تک‌ها و سازمان‌های بزرگ
              </p>
              <h3 className="mt-1.5 text-xl font-bold text-white">
                نسخه سازمانی
              </h3>
              <div className="mt-5 pb-5 border-b border-white/10">
                <span className="text-2xl font-bold text-white">
                  قرارداد اختصاصی
                </span>
                <span className="text-xs text-gray-400 mr-2">
                  ابری اختصاصی یا On-Premises
                </span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  'استقرار کامل روی سرورهای سازمان (On-Premises)',
                  'عملکرد ۱۰۰٪ مستقل در شبکه‌های ایزوله و داخلی',
                  'تضمین قرارداد پایداری ۹۹.۹۹۵٪ (SLA)',
                  'کلاستر اختصاصی و رمزنگاری سرتاسری (E2E)',
                  'مهندس پشتیبانی اختصاصی ۲۴/۷',
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1ABC9C] shrink-0 mt-1" />
                    <span className="text-gray-200">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={onOpenEnterprise}
              className="mt-8 w-full py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors cursor-pointer"
            >
              درخواست مشاوره سازمانی
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
