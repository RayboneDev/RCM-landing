import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

const NAV_ITEMS = [
  { label: 'خانه', href: '#hero' },
  { label: 'ویژگی‌ها', href: '#features' },
  { label: 'دموی زنده', href: '#demo' },
  { label: 'سازمانی', href: '#enterprise' },
  { label: 'تعرفه‌ها', href: '#pricing' },
  { label: 'مستندات', href: '#docs' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-gray-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* RTL Start (Right): Brand Wordmark */}
        <a
          href="#hero"
          className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 rounded-md shrink-0"
          aria-label="صفحه اصلی RCM"
        >
          <BrandMark variant="light" />
        </a>

        {/* Desktop Nav + Actions (RTL End / Left) */}
        <div className="hidden lg:flex items-center gap-7">
          <nav className="flex items-center gap-6" aria-label="منوی اصلی">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#6B7280] hover:text-[#2D3138] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[2px] after:bg-[#EB5757] hover:after:w-full after:transition-all after:duration-150"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="h-5 w-px bg-gray-200" aria-hidden="true" />

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="text-sm font-medium text-[#2D3138] hover:text-[#EB5757] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer px-2 py-2"
            >
              ورود
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              شروع رایگان
            </button>
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            شروع رایگان
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2.5 text-[#2D3138] hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-5 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="منوی موبایل">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 text-sm font-medium text-[#2D3138] hover:bg-[#F7F8FA] hover:text-[#EB5757] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-gray-100 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('login');
                }}
                className="flex-1 py-2.5 text-sm font-medium text-[#2D3138] border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                ورود به پنل
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('signup');
                }}
                className="flex-1 py-2.5 text-sm font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors cursor-pointer"
              >
                شروع رایگان
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
