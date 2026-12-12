import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, BellRing } from 'lucide-react';
import { BrandMark } from './BrandMark';
import type { InPageNotificationPayload } from './LiveDemoSection';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'signup' | 'login';
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  onClose,
}) => {
  const [mode, setMode] = useState<'signup' | 'login'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setError(null);
    setSubmitted(false);
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (mode === 'signup' && fullName.trim().length < 2) {
      setError('لطفاً نام و نام خانوادگی خود را وارد کنید.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError('لطفاً یک نشانی ایمیل معتبر وارد کنید.');
      return;
    }
    if (password.length < 6) {
      setError('رمز عبور باید حداقل ۶ کاراکتر باشد.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <BrandMark variant="light" size="sm" />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-[#2D3138] hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            aria-label="بستن پنجره"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#1ABC9C] mx-auto" />
              <h3 className="text-lg font-bold text-[#2D3138]">
                {mode === 'signup'
                  ? 'حساب رایگان RCM شما آماده است!'
                  : 'ورود با موفقیت انجام شد'}
              </h3>
              <p className="text-xs sm:text-sm text-[#6B7280] leading-6">
                {mode === 'signup'
                  ? `لینک تایید و کلید اولیه API به ایمیل ${email} ارسال شد. می‌توانید تا ۱۰۰ دستگاه فعال را رایگان تست کنید.`
                  : 'در حال انتقال به داشبورد مدیریت اپلیکیشن‌های RCM...'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#22252A] hover:bg-[#31353D] rounded-lg transition-colors cursor-pointer"
              >
                بستن و بازگشت به صفحه
              </button>
            </div>
          ) : (
            <>
              {/* Mode Switcher */}
              <div className="grid grid-cols-2 p-1 bg-[#F7F8FA] border border-gray-200 rounded-lg mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError(null);
                  }}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-white text-[#2D3138] shadow-xs'
                      : 'text-[#6B7280]'
                  }`}
                >
                  شروع رایگان
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                  }}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white text-[#2D3138] shadow-xs'
                      : 'text-[#6B7280]'
                  }`}
                >
                  ورود به حساب
                </button>
              </div>

              <h3
                id="auth-modal-title"
                className="text-base font-bold text-[#2D3138] mb-1"
              >
                {mode === 'signup'
                  ? 'ساخت حساب رایگان توسعه‌دهندگان'
                  : 'ورود به پنل مدیریت RCM'}
              </h3>
              <p className="text-xs text-[#6B7280] mb-5">
                {mode === 'signup'
                  ? 'تا ۱۰۰ دستگاه فعال رایگان • بدون نیاز به کارت بانکی'
                  : 'ایمیل و رمز عبور حساب سازمانی خود را وارد کنید.'}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#2D3138] mb-1.5">
                      نام و نام خانوادگی
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="مثلاً: علی محمدی"
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg focus:border-[#EB5757] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#2D3138] mb-1.5">
                    ایمیل کاری
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="dev@company.ir"
                    className="w-full px-3.5 py-2.5 text-sm font-mono border border-gray-300 rounded-lg focus:border-[#EB5757] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2D3138] mb-1.5">
                    رمز عبور
                  </label>
                  <input
                    type="password"
                    dir="ltr"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 text-sm font-mono border border-gray-300 rounded-lg focus:border-[#EB5757] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs text-[#EB5757] font-medium">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors cursor-pointer"
                >
                  {mode === 'signup' ? 'ایجاد حساب رایگان' : 'ورود به پنل'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

interface EnterpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EnterpriseModal: React.FC<EnterpriseModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [deployment, setDeployment] = useState('on-premises');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setError(null);
    setSubmitted(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (company.trim().length < 2) {
      setError('لطفاً نام شرکت یا سازمان را وارد کنید.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('لطفاً ایمیل سازمانی معتبر وارد کنید.');
      return;
    }
    if (phone.trim().length < 8) {
      setError('لطفاً شماره تماس معتبر وارد کنید.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enterprise-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#22252A] text-white flex items-center justify-between">
          <div>
            <h3 id="enterprise-modal-title" className="text-base font-bold">
              درخواست مشاوره نسخه سازمانی <span dir="ltr">RCM</span>
            </h3>
            <p className="text-xs text-gray-300 mt-1">
              استقرار On-Premises، شبکه‌های ایزوله و تضمین SLA ۹۹.۹۹۵٪
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            aria-label="بستن پنجره"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-5 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#1ABC9C] mx-auto" />
              <h4 className="text-lg font-bold text-[#2D3138]">
                درخواست شما ثبت شد
              </h4>
              <p className="text-xs sm:text-sm text-[#6B7280] leading-6">
                مهندسان راهکار سازمانی RCM ظرف کمتر از ۴ ساعت کاری برای هماهنگی
                جلسه فنی با تیم <strong>{company}</strong> تماس می‌گیرند.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-[#22252A] hover:bg-[#31353D] rounded-lg transition-colors cursor-pointer"
              >
                تایید و بستن
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#2D3138] mb-1.5">
                  نام سازمان یا شرکت
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="مثلاً: گروه فناوری پارس"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg focus:border-[#EB5757] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2D3138] mb-1.5">
                    ایمیل سازمانی
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="cto@company.ir"
                    className="w-full px-3.5 py-2.5 text-sm font-mono border border-gray-300 rounded-lg focus:border-[#EB5757] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2D3138] mb-1.5">
                    شماره تماس
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="021-88001234"
                    className="w-full px-3.5 py-2.5 text-sm font-mono border border-gray-300 rounded-lg focus:border-[#EB5757] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2D3138] mb-1.5">
                  مدل استقرار مورد نظر
                </label>
                <select
                  value={deployment}
                  onChange={(e) => setDeployment(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg bg-white focus:border-[#EB5757] focus:outline-none"
                >
                  <option value="on-premises">
                    استقرار اختصاصی روی سرورهای سازمان (On-Premises)
                  </option>
                  <option value="isolated">
                    شبکه داخلی و کاملاً ایزوله (Air-Gapped)
                  </option>
                  <option value="dedicated-cloud">
                    کلاستر ابری اختصاصی RCM با تضمین SLA
                  </option>
                </select>
              </div>

              {error && (
                <p className="text-xs text-[#EB5757] font-medium">{error}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 text-sm font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors cursor-pointer"
              >
                ثبت درخواست مشاوره فنی
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface PushToastStackProps {
  toasts: InPageNotificationPayload[];
  onDismiss: (id: string) => void;
}

export const PushToastStack: React.FC<PushToastStackProps> = ({
  toasts,
  onDismiss,
}) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed top-20 left-4 z-50 flex flex-col gap-3 w-[calc(100vw-2rem)] max-w-sm pointer-events-none"
      aria-live="assertive"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-[#22252A] text-white border border-white/15 rounded-xl p-4 shadow-2xl flex items-start gap-3.5"
        >
          <div className="w-9 h-9 rounded-lg bg-[#EB5757] text-white flex items-center justify-center shrink-0 mt-0.5">
            <BellRing className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-white truncate">
                {toast.title}
              </span>
              <span className="text-[10px] text-[#1ABC9C] tabular-nums shrink-0">
                {toast.latencyMs.toLocaleString('fa-IR')}ms
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-200 leading-5">
              {toast.body}
            </p>
            <div className="mt-1.5 text-[10px] text-gray-400 ltr-mono truncate text-left">
              to: {toast.deviceId}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="text-gray-400 hover:text-white p-1 rounded transition-colors cursor-pointer shrink-0"
            aria-label="بستن اعلان"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
