import React from 'react';
import { BrandMark } from './BrandMark';

interface TestimonialsAndFooterProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
  onOpenEnterprise: () => void;
}

const TESTIMONIALS = [
  {
    quote:
      'پیش از مهاجرت به RCM، بخش قابل‌توجهی از کاربران گوشی‌های هواوی و دستگاه‌های بدون سرویس گوگل نوتیفیکیشن تایید تراکنش را با تاخیر می‌دیدند. الان نرخ تحویل ما بالای ۹۹.۷٪ است و پیام‌ها زیر ۱۰۰ میلی‌ثانیه می‌رسند.',
    author: 'امیرحسین شریفی',
    role: 'معمار نرم‌افزار',
    company: 'گروه فین‌تک نواپی',
  },
  {
    quote:
      'مهاجرت کامل از سرویس قبلی به SDK اندروید و REST API سرویس RCM کمتر از یک روز کاری زمان برد. مستندات شفاف و عدم وابستگی به زیرساخت‌های تحریم‌پذیر، بزرگ‌ترین دغدغه تیم زیرساخت ما را حل کرد.',
    author: 'سارا کاظمی',
    role: 'مدیر فنی (CTO)',
    company: 'سامانه لجستیک ترابرآنلاین',
  },
  {
    quote:
      'در پیک سفارش‌های شامگاهی که هم‌زمان به بیش از ۳۰۰ هزار کاربر پیام ارسال می‌کنیم، هیچ افت سرعتی ندیده‌ایم. مصرف باتری SDK اندروید RCM هم نسبت به راهکارهای سوکتی داخلی ما کاملاً ناچیز است.',
    author: 'پویا رضایی',
    role: 'توسعه‌دهنده ارشد موبایل',
    company: 'اپلیکیشن پیک‌سریع',
  },
];

export const TestimonialsAndFooter: React.FC<TestimonialsAndFooterProps> = ({
  onOpenAuth,
  onOpenEnterprise,
}) => {
  return (
    <>
      {/* 10. Developer Testimonials (Light Gray #F7F8FA) */}
      <section className="bg-[#F7F8FA] border-t border-gray-200/80 py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2D3138] text-balance">
              تجربه تیم‌های فنی از <span dir="ltr" className="inline-block">RCM</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6B7280]">
              دیدگاه مهندسان و مدیران فنی که زیرساخت ارسال پیام خود را روی RCM
              اجرا می‌کنند.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.author}
                className="bg-white border border-gray-200/90 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <blockquote className="text-sm text-[#2D3138] leading-8">
                  «{item.quote}»
                </blockquote>

                <figcaption className="mt-6 pt-5 border-t border-gray-100">
                  <div className="text-sm font-bold text-[#2D3138]">
                    {item.author}
                  </div>
                  <div className="mt-0.5 text-xs text-[#6B7280]">
                    {item.role} · {item.company}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Final Conversion CTA Banner */}
      <section className="bg-[#22252A] text-white py-20 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="max-w-2xl mx-auto text-2xl sm:text-3xl font-bold text-white text-balance leading-snug">
            ارسال سریع و مطمئن پوش نوتیفیکیشن را همین امروز شروع کنید
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-gray-300 leading-relaxed">
            پلن رایگان دائمی برای شروع و تست کامل زیرساخت، بدون نیاز به کارت
            بانکی.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:w-auto px-8 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              ساخت حساب رایگان
            </button>
            <a
              href="#demo"
              className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base font-medium text-gray-200 hover:text-white border border-white/25 hover:border-white/60 rounded-lg transition-colors whitespace-nowrap"
            >
              آزمایش در دموی زنده
            </a>
          </div>
        </div>
      </section>

      {/* 12. Clean Multi-Column Footer (Dark Charcoal #22252A) */}
      <footer className="bg-[#22252A] text-gray-300 pt-16 pb-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            {/* Column 1: Brand + Tagline + System Status */}
            <div className="space-y-4">
              <BrandMark variant="dark" />
              <p className="text-xs sm:text-sm text-gray-400 leading-7">
                زیرساخت مستقل و فوق‌العاده پایدار ارسال پوش نوتیفیکیشن برای
                اپلیکیشن‌های موبایل، وب و سرویس‌های سازمانی.
              </p>
              <div className="pt-1 inline-flex items-center gap-2 text-xs text-gray-300">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1ABC9C] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#1ABC9C]" />
                </span>
                <span>همه سرویس‌ها فعال هستند</span>
              </div>
            </div>

            {/* Column 2: Product */}
            <div>
              <h3 className="text-sm font-bold text-white mb-4">محصول</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
                <li>
                  <a
                    href="#features"
                    className="hover:text-white transition-colors"
                  >
                    ویژگی‌ها
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="hover:text-white transition-colors"
                  >
                    تعرفه‌ها
                  </a>
                </li>
                <li>
                  <a
                    href="#enterprise"
                    className="hover:text-white transition-colors"
                  >
                    نسخه سازمانی
                  </a>
                </li>
                <li>
                  <a
                    href="#demo"
                    className="hover:text-white transition-colors"
                  >
                    دموی زنده
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Developers */}
            <div>
              <h3 className="text-sm font-bold text-white mb-4">
                توسعه‌دهندگان
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
                <li>
                  <a
                    href="#docs"
                    className="hover:text-white transition-colors"
                  >
                    مستندات فنی
                  </a>
                </li>
                <li>
                  <a
                    href="#docs"
                    className="hover:text-white transition-colors"
                  >
                    مرجع REST API
                  </a>
                </li>
                <li>
                  <a
                    href="#docs"
                    className="hover:text-white transition-colors"
                  >
                    SDKها
                  </a>
                </li>
                <li>
                  <a
                    href="#demo"
                    className="hover:text-white transition-colors"
                  >
                    تغییرات نسخه‌ها
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact & Social */}
            <div>
              <h3 className="text-sm font-bold text-white mb-4">
                ارتباط با ما
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
                <li>
                  <a
                    href="#hero"
                    className="hover:text-white transition-colors"
                  >
                    درباره ما
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenEnterprise}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    تماس با پشتیبانی
                  </button>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="hover:text-white transition-colors"
                  >
                    قوانین و حریم خصوصی
                  </a>
                </li>
                <li className="pt-1">
                  <a
                    href="mailto:support@rcm.ir"
                    className="ltr-mono text-xs text-gray-300 hover:text-white transition-colors"
                  >
                    support@rcm.ir
                  </a>
                </li>
              </ul>

              <div className="mt-5 flex items-center gap-4 text-xs text-gray-400">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  dir="ltr"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  dir="ltr"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noreferrer"
                  dir="ltr"
                  className="hover:text-white transition-colors"
                >
                  Telegram
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
            <p>
              © ۱۴۰۵ سرویس پوش نوتیفیکیشن <span dir="ltr">RCM</span>. تمامی حقوق
              محفوظ است.
            </p>
            <p className="ltr-mono text-[11px] text-gray-500">
              RCM Push Gateway · Reliable Real-Time Messaging
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
