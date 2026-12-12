import React, { useState, useRef } from 'react';
import {
  Smartphone,
  Globe,
  Download,
  Copy,
  Check,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ClipboardPaste,
  ExternalLink,
  Code2,
} from 'lucide-react';

export interface InPageNotificationPayload {
  id: string;
  title: string;
  body: string;
  deviceId: string;
  platform: 'web' | 'android';
  latencyMs: number;
}

interface LiveDemoSectionProps {
  onInPagePush: (payload: InPageNotificationPayload) => void;
  onOpenSupport: () => void;
}

interface DemoSendResponse {
  ok: boolean;
  latencyMs: number;
  platform: 'web' | 'android';
  usedNativeBrowserNotification: boolean;
  error?: string;
}

const DEFAULT_DEMO_MESSAGE =
  'سلام از RCM! پوش نوتیفیکیشن شما در کسری از ثانیه رسید.';

/**
 * Generates a deterministic-looking realistic Web Push token for preview mode.
 */
function generateWebToken(): string {
  const chars = '0123456789abcdef';
  let suffix = '';
  for (let i = 0; i < 20; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `web_${suffix}`;
}

/**
 * Single clean async dispatch handler for the RCM Live Demo.
 *
 * BACKEND INTEGRATION GUIDE:
 * Replace the preview simulation block below with a real fetch call to your
 * RCM demo backend endpoint (`POST /api/demo/send`), for example:
 *
 *   const res = await fetch('/api/demo/send', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify({ deviceId, message }),
 *   });
 *   if (!res.ok) throw new Error('ارسال پیام با خطا مواجه شد.');
 *   const data = await res.json(); // { ok: true, latencyMs: 38 }
 *
 * In preview mode (when no backend endpoint is attached), this handler
 * gracefully triggers a real browser `new Notification(...)` when permission
 * is granted and returns realistic millisecond dispatch telemetry.
 */
async function sendDemoNotification(
  deviceId: string,
  message: string,
  options: {
    registeredWebToken: string | null;
    nativePermissionGranted: boolean;
  }
): Promise<DemoSendResponse> {
  const trimmedId = deviceId.trim();

  if (!trimmedId) {
    return {
      ok: false,
      latencyMs: 0,
      platform: 'android',
      usedNativeBrowserNotification: false,
      error: 'لطفاً ابتدا شناسه دستگاه (Device ID) را وارد یا مرورگر خود را ثبت کنید.',
    };
  }

  // Validate realistic token pattern (alphanumeric, underscores, hyphens, min 12 chars)
  const validPattern = /^[a-zA-Z0-9_-]{12,64}$/;
  if (!validPattern.test(trimmedId)) {
    return {
      ok: false,
      latencyMs: 0,
      platform: 'android',
      usedNativeBrowserNotification: false,
      error:
        'فرمت شناسه دستگاه نامعتبر است. شناسه معتبر شامل حداقل ۱۲ کاراکتر انگلیسی و عدد (مانند a6345d0278adc55d3474f5) است.',
    };
  }

  const isWebToken =
    trimmedId.startsWith('web_') || trimmedId === options.registeredWebToken;
  const platform: 'web' | 'android' = isWebToken ? 'web' : 'android';

  // --- REAL BACKEND HOOK (uncomment when deploying with /api/demo/send) ---
  // const startedAt = performance.now();
  // const response = await fetch('/api/demo/send', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ deviceId: trimmedId, message }),
  // });
  // const payload = await response.json();
  // if (!response.ok) {
  //   return { ok: false, latencyMs: 0, platform, usedNativeBrowserNotification: false, error: payload.error };
  // }
  // return { ok: true, latencyMs: Math.round(performance.now() - startedAt), platform, usedNativeBrowserNotification: false };

  // --- PREVIEW MODE FALLBACK (smooth simulated dispatch + real Web Notification) ---
  await new Promise((resolve) => setTimeout(resolve, 420));
  const simulatedLatencyMs = 34 + Math.floor(Math.random() * 14); // ~34–47ms

  let usedNativeBrowserNotification = false;
  if (
    isWebToken &&
    options.nativePermissionGranted &&
    typeof window !== 'undefined' &&
    'Notification' in window &&
    Notification.permission === 'granted'
  ) {
    try {
      new Notification('پیام آزمایشی RCM', {
        body: message || DEFAULT_DEMO_MESSAGE,
        dir: 'rtl',
        lang: 'fa',
      });
      usedNativeBrowserNotification = true;
    } catch {
      // Sandboxed iframes may block direct Notification constructor; handled via in-page push banner
    }
  }

  return {
    ok: true,
    latencyMs: simulatedLatencyMs,
    platform,
    usedNativeBrowserNotification,
  };
}

/**
 * Clean inline SVG QR Code graphic pointing conceptually to /downloads/demo-app.apk
 */
const ApkQrSvg: React.FC = () => (
  <svg
    viewBox="0 0 116 116"
    className="w-24 h-24 shrink-0"
    role="img"
    aria-label="کد QR برای دانلود فایل APK اپلیکیشن دموی RCM"
  >
    <rect width="116" height="116" rx="6" fill="#FFFFFF" />
    {/* Finder pattern top-left */}
    <rect x="8" y="8" width="28" height="28" fill="#22252A" rx="2" />
    <rect x="12" y="12" width="20" height="20" fill="#FFFFFF" rx="1" />
    <rect x="16" y="16" width="12" height="12" fill="#22252A" rx="1" />
    {/* Finder pattern top-right */}
    <rect x="80" y="8" width="28" height="28" fill="#22252A" rx="2" />
    <rect x="84" y="12" width="20" height="20" fill="#FFFFFF" rx="1" />
    <rect x="88" y="16" width="12" height="12" fill="#22252A" rx="1" />
    {/* Finder pattern bottom-left */}
    <rect x="8" y="80" width="28" height="28" fill="#22252A" rx="2" />
    <rect x="12" y="84" width="20" height="20" fill="#FFFFFF" rx="1" />
    <rect x="16" y="88" width="12" height="12" fill="#22252A" rx="1" />
    {/* Data matrix modules */}
    <g fill="#22252A">
      <rect x="44" y="10" width="6" height="6" />
      <rect x="56" y="10" width="6" height="6" />
      <rect x="68" y="10" width="6" height="6" />
      <rect x="44" y="22" width="6" height="6" />
      <rect x="50" y="28" width="6" height="6" />
      <rect x="62" y="22" width="6" height="6" />
      <rect x="68" y="28" width="6" height="6" />

      <rect x="10" y="44" width="6" height="6" />
      <rect x="22" y="44" width="6" height="6" />
      <rect x="28" y="50" width="6" height="6" />
      <rect x="16" y="56" width="6" height="6" />
      <rect x="10" y="68" width="6" height="6" />
      <rect x="22" y="62" width="6" height="6" />
      <rect x="34" y="68" width="6" height="6" />

      {/* Center coral accent module */}
      <rect x="48" y="48" width="20" height="20" rx="3" fill="#EB5757" />
      <path
        d="M58 53V63M54 57L58 53L62 57"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <rect x="76" y="44" width="6" height="6" />
      <rect x="88" y="44" width="6" height="6" />
      <rect x="100" y="44" width="6" height="6" />
      <rect x="82" y="56" width="6" height="6" />
      <rect x="94" y="56" width="6" height="6" />
      <rect x="76" y="68" width="6" height="6" />
      <rect x="88" y="68" width="6" height="6" />
      <rect x="100" y="62" width="6" height="6" />

      <rect x="44" y="76" width="6" height="6" />
      <rect x="56" y="76" width="6" height="6" />
      <rect x="68" y="82" width="6" height="6" />
      <rect x="44" y="94" width="6" height="6" />
      <rect x="56" y="88" width="6" height="6" />
      <rect x="62" y="100" width="6" height="6" />
      <rect x="76" y="88" width="6" height="6" />
      <rect x="88" y="82" width="6" height="6" />
      <rect x="94" y="94" width="6" height="6" />
      <rect x="100" y="100" width="6" height="6" />
      <rect x="82" y="100" width="6" height="6" />
    </g>
  </svg>
);

export const LiveDemoSection: React.FC<LiveDemoSectionProps> = ({
  onInPagePush,
  onOpenSupport,
}) => {
  // Step 1 Web Push registration state
  const [webRegState, setWebRegState] = useState<
    'idle' | 'registering' | 'registered'
  >('idle');
  const [nativePermissionGranted, setNativePermissionGranted] = useState(false);
  const [webToken, setWebToken] = useState<string | null>(null);
  const [copiedWebToken, setCopiedWebToken] = useState(false);
  const [apkNotice, setApkNotice] = useState<string | null>(null);

  // Step 2 Form state
  const [deviceId, setDeviceId] = useState('');
  const [message, setMessage] = useState(DEFAULT_DEMO_MESSAGE);
  const [highlightInput, setHighlightInput] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
    latencyMs?: number;
    platform?: 'web' | 'android';
  } | null>(null);

  const deviceInputRef = useRef<HTMLInputElement>(null);

  const triggerHighlight = () => {
    setHighlightInput(true);
    setTimeout(() => setHighlightInput(false), 1800);
  };

  const handleRegisterBrowser = async () => {
    setWebRegState('registering');
    setFeedback(null);

    let permissionGranted = false;
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        if (Notification.permission === 'granted') {
          permissionGranted = true;
        } else if (Notification.permission !== 'denied') {
          const result = await Notification.requestPermission();
          permissionGranted = result === 'granted';
        }
      } catch {
        // Fallback gracefully inside restricted preview environments
        permissionGranted = false;
      }
    }

    await new Promise((r) => setTimeout(r, 380));

    const newToken = webToken || generateWebToken();
    setNativePermissionGranted(permissionGranted);
    setWebToken(newToken);
    setWebRegState('registered');
    setDeviceId(newToken);
    triggerHighlight();
    deviceInputRef.current?.focus();
  };

  const handleUseSampleAndroidId = () => {
    const sampleAndroid = 'a6345d0278adc55d3474f5';
    setDeviceId(sampleAndroid);
    setFeedback(null);
    triggerHighlight();
    deviceInputRef.current?.focus();
  };

  const handleCopyWebToken = () => {
    if (!webToken) return;
    navigator.clipboard?.writeText(webToken);
    setCopiedWebToken(true);
    setTimeout(() => setCopiedWebToken(false), 1600);
  };

  const handlePasteDeviceId = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setDeviceId(text.trim());
        setFeedback(null);
      }
    } catch {
      // Clipboard read may be blocked by browser permissions
      deviceInputRef.current?.focus();
    }
  };

  const handleSubmitDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setFeedback(null);

    try {
      const finalMessage = message.trim() || DEFAULT_DEMO_MESSAGE;
      const result = await sendDemoNotification(deviceId, finalMessage, {
        registeredWebToken: webToken,
        nativePermissionGranted,
      });

      if (!result.ok) {
        setFeedback({
          type: 'error',
          text: result.error || 'ارسال نوتیفیکیشن ناموفق بود.',
        });
      } else {
        setFeedback({
          type: 'success',
          text: 'نوتیفیکیشن با موفقیت ارسال شد!',
          latencyMs: result.latencyMs,
          platform: result.platform,
        });

        // Always fire clean in-page push banner so user visually experiences delivery
        onInPagePush({
          id: `push_${Date.now()}`,
          title:
            result.platform === 'web'
              ? 'RCM — Web Push دریافت شد'
              : 'RCM — شبیه‌سازی ارسال به Android',
          body: finalMessage,
          deviceId: deviceId.trim(),
          platform: result.platform,
          latencyMs: result.latencyMs,
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'خطا در ارتباط با سرور ارسال. لطفاً اتصال اینترنت خود را بررسی کرده و دوباره تلاش کنید.',
      });
    } finally {
      setIsSending(false);
    }
  };

  // Detect entered token platform dynamically
  const trimmedDevice = deviceId.trim();
  const detectedMode: 'web' | 'android' | 'empty' = !trimmedDevice
    ? 'empty'
    : trimmedDevice.startsWith('web_') || trimmedDevice === webToken
    ? 'web'
    : 'android';

  return (
    <section
      id="demo"
      className="bg-[#F7F8FA] border-y border-gray-200/80 py-20 sm:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-semibold text-[#EB5757] mb-2.5">
            بدون نیاز به ثبت‌نام و کدنویسی
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2D3138] text-balance">
            دموی زنده ارسال پوش نوتیفیکیشن
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-[#6B7280] leading-relaxed">
            سرعت و پایداری ارسال را همین حالا روی مرورگر خود یا گوشی اندرویدی
            آزمایش کنید.
          </p>
        </div>

        {/* STEP 1 */}
        <div className="mb-8">
          <h3 className="text-base sm:text-lg font-bold text-[#2D3138] mb-5">
            ۱. روش دریافت نوتیفیکیشن را انتخاب کنید
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Card A — Android APK */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#FFF1F1] text-[#EB5757] flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#2D3138]">
                      تست روی گوشی اندروید
                    </h4>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      سازگار با همه دستگاه‌های اندرویدی (حتی بدون Google Play)
                    </p>
                  </div>
                </div>

                {/* Download CTA + QR Code Row */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pb-6 border-b border-gray-100">
                  <div className="flex-1 space-y-3 w-full sm:w-auto">
                    <a
                      href="/downloads/demo-app.apk"
                      download="rcm-demo-app.apk"
                      onClick={(e) => {
                        e.preventDefault();
                        setApkNotice(
                          'لینک مستقیم فایل /downloads/demo-app.apk آماده اتصال به سرور فایل شماست. برای تست فوری روی دسکتاپ می‌توانید از دکمه شناسه نمونه پایین استفاده کنید.'
                        );
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>دانلود مستقیم فایل APK</span>
                    </a>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7280]">
                      <span className="ltr-mono text-[#2D3138]">
                        v1.0 · 4.2 MB
                      </span>
                      <span aria-hidden="true">·</span>
                      <a
                        href="#demo"
                        onClick={(e) => {
                          e.preventDefault();
                          setApkNotice(
                            'صفحه دریافت از کافه‌بازار و گوگل‌پلی پس از انتشار نسخه رسمی متصل می‌شود.'
                          );
                        }}
                        className="text-[#6B7280] hover:text-[#EB5757] underline underline-offset-4 transition-colors"
                      >
                        دریافت از کافه‌بازار / گوگل‌پلی
                      </a>
                    </div>
                  </div>

                  {/* Compact QR Code */}
                  <div className="flex sm:flex-col items-center gap-3 sm:gap-1.5 bg-[#F7F8FA] border border-gray-200/80 rounded-lg p-2.5 sm:w-32 shrink-0">
                    <ApkQrSvg />
                    <span className="text-[11px] leading-4 text-[#6B7280] sm:text-center">
                      برای دانلود مستقیم APK با دوربین گوشی اسکن کنید
                    </span>
                  </div>
                </div>

                {apkNotice && (
                  <p className="mt-3 text-xs text-[#2D3138] bg-[#F7F8FA] border border-gray-200 rounded-lg px-3.5 py-2.5 leading-6">
                    {apkNotice}
                  </p>
                )}

                {/* 3-Step Micro-Guide */}
                <ol className="mt-5 space-y-2.5 text-xs sm:text-sm text-[#6B7280] leading-6">
                  <li className="flex items-start gap-2.5">
                    <span className="font-bold text-[#2D3138] tabular-nums">
                      ۱.
                    </span>
                    <span>
                      فایل APK را نصب و اپلیکیشن دمو را باز کنید.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-bold text-[#2D3138] tabular-nums">
                      ۲.
                    </span>
                    <span>
                      اپلیکیشن به صورت خودکار متصل شده و یک{' '}
                      <code className="ltr-mono text-xs text-[#2D3138] bg-[#F7F8FA] px-1.5 py-0.5 rounded">
                        Device ID
                      </code>{' '}
                      نمایش می‌دهد.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-bold text-[#2D3138] tabular-nums">
                      ۳.
                    </span>
                    <span>
                      دکمه کپی را بزنید و شناسه را در کادر پایین وارد کنید.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={handleUseSampleAndroidId}
                  className="text-xs font-medium text-[#EB5757] hover:text-[#D94646] transition-colors cursor-pointer"
                >
                  گوشی اندروید در دسترس نیست؟ جای‌گذاری شناسه نمونه اندروید
                </button>
              </div>
            </div>

            {/* Card B — Web Browser Push */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#E9FAF6] text-[#159A80] flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#2D3138]">
                      تست فوری روی همین مرورگر
                    </h4>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      دریافت آنی پوش نوتیفیکیشن وب بدون نصب اپلیکیشن
                    </p>
                  </div>
                </div>

                {/* Registration Action Area */}
                <div className="pb-6 border-b border-gray-100">
                  {webRegState !== 'registered' ? (
                    <button
                      type="button"
                      disabled={webRegState === 'registering'}
                      onClick={handleRegisterBrowser}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#22252A] hover:bg-[#31353D] disabled:opacity-70 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {webRegState === 'registering' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>در حال ثبت مرورگر...</span>
                        </>
                      ) : (
                        <>
                          <Globe className="w-4 h-4" />
                          <span>ثبت این مرورگر برای دریافت پیام</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <div className="space-y-3.5">
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#159A80]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>مرورگر با موفقیت ثبت شد ✓</span>
                      </div>

                      {/* Generated LTR Web Device Token */}
                      <div className="flex items-center justify-between gap-2 bg-[#F7F8FA] border border-[#1ABC9C]/40 rounded-lg px-3.5 py-2.5">
                        <code className="ltr-mono text-xs sm:text-sm text-[#2D3138] truncate">
                          {webToken}
                        </code>
                        <button
                          type="button"
                          onClick={handleCopyWebToken}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#2D3138] hover:text-[#159A80] bg-white border border-gray-200 rounded-md transition-colors shrink-0 cursor-pointer"
                        >
                          {copiedWebToken ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#1ABC9C]" />
                              <span>کپی شد</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>کپی</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-xs text-[#6B7280]">
                        شناسه مرورگر شما به صورت خودکار در کادر مرحله ۲ قرار
                        گرفت.
                        {!nativePermissionGranted &&
                          ' (در حالت پیش‌نمایش، اعلان به صورت بنر زنده در صفحه نمایش داده می‌شود.)'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Browser Compatibility Helper Note */}
                <p className="mt-5 text-xs sm:text-sm text-[#6B7280] leading-7">
                  پشتیبانی از Chrome، Firefox، Edge و Safari (در iOS 16.4 به
                  بالا ابتدا گزینه{' '}
                  <span dir="ltr" className="font-medium text-[#2D3138]">
                    Add to Home Screen
                  </span>{' '}
                  را بزنید).
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 text-xs text-[#6B7280]">
                توکن ثبت‌شده به صورت موقت جهت تست فوری ایجاد می‌شود و هیچ داده
                شخصی ذخیره نمی‌گردد.
              </div>
            </div>
          </div>
        </div>

        {/* STEP 2: Send Test Notification Form */}
        <div className="mb-8">
          <h3 className="text-base sm:text-lg font-bold text-[#2D3138] mb-5">
            ۲. شناسه دستگاه را وارد و پیام ارسال کنید
          </h3>

          <form
            onSubmit={handleSubmitDemo}
            className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8"
          >
            {/* Method Indicator Line */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-gray-100 text-xs">
              <span className="font-medium text-[#6B7280]">
                مقصد تشخیص داده‌شده:
              </span>
              {detectedMode === 'empty' && (
                <span className="text-[#6B7280]">
                  در انتظار ورود شناسه دستگاه (اندروید یا مرورگر وب)
                </span>
              )}
              {detectedMode === 'web' && (
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#159A80]">
                  <Globe className="w-3.5 h-3.5" />
                  <span>مرورگر وب ثبت‌شده (Web Push)</span>
                </span>
              )}
              {detectedMode === 'android' && (
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#EB5757]">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>اپلیکیشن اندروید (Android APK)</span>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Field 1: Device ID (Required) */}
              <div className="lg:col-span-5">
                <label
                  htmlFor="rcm-device-id"
                  className="block text-sm font-semibold text-[#2D3138] mb-2"
                >
                  شناسه دستگاه (<span dir="ltr">Device ID</span>){' '}
                  <span className="text-[#EB5757]">*</span>
                </label>
                <div className="relative flex items-center">
                  <input
                    ref={deviceInputRef}
                    id="rcm-device-id"
                    type="text"
                    dir="ltr"
                    value={deviceId}
                    onChange={(e) => {
                      setDeviceId(e.target.value);
                      if (feedback?.type === 'error') setFeedback(null);
                    }}
                    placeholder="a6345d0278adc55d3474f5"
                    className={`w-full pl-3.5 pr-24 py-3 text-sm font-mono bg-white border rounded-lg transition-all duration-200 focus:outline-none ${
                      highlightInput
                        ? 'border-[#1ABC9C] ring-4 ring-[#1ABC9C]/20'
                        : 'border-gray-300 focus:border-[#EB5757]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handlePasteDeviceId}
                    className="absolute right-2 inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#6B7280] hover:text-[#2D3138] bg-[#F7F8FA] hover:bg-gray-200/70 rounded-md transition-colors cursor-pointer"
                    title="جای‌گذاری از کلیپ‌بورد"
                  >
                    <ClipboardPaste className="w-3.5 h-3.5" />
                    <span>جای‌گذاری</span>
                  </button>
                </div>
              </div>

              {/* Field 2: Test Message (Optional, max 120 chars) */}
              <div className="lg:col-span-7">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="rcm-demo-message"
                    className="block text-sm font-semibold text-[#2D3138]"
                  >
                    متن پیام آزمایشی
                  </label>
                  <span className="text-xs text-[#6B7280] tabular-nums">
                    {message.length.toLocaleString('fa-IR')} / ۱۲۰ کاراکتر
                  </span>
                </div>
                <input
                  id="rcm-demo-message"
                  type="text"
                  maxLength={120}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={DEFAULT_DEMO_MESSAGE}
                  className="w-full px-4 py-3 text-sm bg-white border border-gray-300 rounded-lg focus:border-[#EB5757] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Submit Button Row */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                disabled={isSending}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] disabled:opacity-75 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>در حال ارسال...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>ارسال نوتیفیکیشن آزمایشی</span>
                  </>
                )}
              </button>

              <span className="text-xs text-[#6B7280] ltr-mono text-left sm:text-right">
                Endpoint: POST /api/demo/send
              </span>
            </div>

            {/* Live Delivery Feedback Box */}
            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-6 rounded-xl border p-4 sm:p-5 ${
                  feedback.type === 'success'
                    ? 'bg-[#E9FAF6]/70 border-[#1ABC9C]/40 text-[#116958]'
                    : 'bg-[#FFF2F2] border-[#EB5757]/40 text-[#9B2C2C]'
                }`}
              >
                <div className="flex items-start gap-3">
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-[#1ABC9C] shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-[#EB5757] shrink-0 mt-0.5" />
                  )}

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="text-sm font-bold">{feedback.text}</span>
                      {feedback.type === 'success' && feedback.latencyMs && (
                        <span className="text-xs font-semibold text-[#159A80] tabular-nums">
                          زمان ارسال:{' '}
                          {feedback.latencyMs.toLocaleString('fa-IR')} میلی‌ثانیه
                        </span>
                      )}
                    </div>

                    {feedback.type === 'success' && (
                      <p className="mt-2 text-xs text-[#2D3138]/80 leading-6">
                        پیام را دریافت نکردید؟ وضعیت{' '}
                        <span dir="ltr" className="font-mono">
                          Do Not Disturb
                        </span>{' '}
                        دستگاه را بررسی کنید یا{' '}
                        <button
                          type="button"
                          onClick={onOpenSupport}
                          className="underline font-semibold text-[#2D3138] hover:text-[#EB5757] cursor-pointer"
                        >
                          با تیم فنی ما تماس بگیرید
                        </button>
                        .
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* STEP 3: Open-Source Proof Strip */}
        <div className="bg-[#22252A] text-white rounded-xl px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <Code2 className="w-5 h-5 text-[#1ABC9C] shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs sm:text-sm text-gray-200 leading-6">
              کد منبع اپلیکیشن دموی اندروید و وب را بررسی کنید تا ببینید
              راه‌اندازی SDK چقدر ساده است.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white border border-white/30 hover:border-white hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>سورس دموی اندروید (GitHub)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white border border-white/30 hover:border-white hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>سورس دموی وب (GitHub)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
