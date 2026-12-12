import React, { useState } from 'react';
import {
  Activity,
  Globe,
  Zap,
  Layers,
  CreditCard,
  TrendingUp,
  BatteryCharging,
  Radio,
  BookOpen,
  ShieldCheck,
  Copy,
  Check,
  Terminal,
  Smartphone,
  Cpu,
  Code2,
  Server,
} from 'lucide-react';

export type SdkTabId = 'curl' | 'nodejs' | 'android' | 'web' | 'flutter';

interface CapabilitiesAndEnterpriseProps {
  activeSdkTab: SdkTabId;
  onSelectSdkTab: (tab: SdkTabId) => void;
  onOpenEnterprise: () => void;
}

const CAPABILITIES = [
  {
    icon: Activity,
    title: 'پایداری و نرخ تحویل بالا',
    desc: 'پروتکل اتصال پایدار اختصاصی برای افزایش چشمگیر نرخ تحویل فوری حتی در شرایط شبکه ناپایدار.',
  },
  {
    icon: Globe,
    title: 'مستقل و بدون محدودیت جغرافیایی',
    desc: 'عملکرد پایدار روی همه دستگاه‌ها، از جمله دستگاه‌های بدون سرویس‌های گوگل (Non-GMS) و شبکه‌های داخلی.',
  },
  {
    icon: Zap,
    title: 'سرعت در مقیاس میلی‌ثانیه',
    desc: 'تحویل آنی پیام‌ها به دستگاه‌های متصل با کمترین تاخیر ممکن برای تراکنش‌ها و هشدارهای بحرانی.',
  },
  {
    icon: Layers,
    title: 'پشتیبانی چندپلتفرمی',
    desc: 'کتابخانه‌های بومی و سبک برای اندروید، iOS، مرورگرهای وب و فریم‌ورک‌های کراس‌پلتفرم.',
  },
  {
    icon: CreditCard,
    title: 'قیمت‌گذاری شفاف و مقیاس‌پذیر',
    desc: 'پرداخت متناسب با رشد واقعی کاربران فعال، مناسب برای استارتاپ‌ها تا سازمان‌های بزرگ.',
  },
  {
    icon: TrendingUp,
    title: 'مقیاس‌پذیری خودکار',
    desc: 'زیرساخت ابری انعطاف‌پذیر که بدون افت سرعت همگام با رشد میلیون‌ها کاربر شما مقیاس می‌گیرد.',
  },
];

const PLATFORMS: { label: string; sdkTarget: SdkTabId; icon: React.ReactNode }[] = [
  { label: 'Android', sdkTarget: 'android', icon: <Smartphone className="w-5 h-5" /> },
  { label: 'iOS', sdkTarget: 'curl', icon: <Smartphone className="w-5 h-5" /> },
  { label: 'Web Push', sdkTarget: 'web', icon: <Globe className="w-5 h-5" /> },
  { label: 'Flutter', sdkTarget: 'flutter', icon: <Layers className="w-5 h-5" /> },
  { label: 'React Native', sdkTarget: 'nodejs', icon: <Code2 className="w-5 h-5" /> },
  { label: 'Java/Kotlin', sdkTarget: 'android', icon: <Cpu className="w-5 h-5" /> },
  { label: 'Node.js', sdkTarget: 'nodejs', icon: <Server className="w-5 h-5" /> },
  { label: 'Ionic', sdkTarget: 'web', icon: <Radio className="w-5 h-5" /> },
  { label: '.NET MAUI', sdkTarget: 'curl', icon: <Terminal className="w-5 h-5" /> },
];

const PILLARS = [
  {
    num: '۰۱',
    icon: BatteryCharging,
    title: 'اتصال پایدار و کم‌مصرف',
    desc: 'استفاده از پروتکل سبک با مصرف حداقلی باتری و اینترنت، بدون وابستگی اجباری به زیرساخت‌های شخص ثالث یا سرویس‌های تحریم‌پذیر.',
  },
  {
    num: '۰۲',
    icon: Radio,
    title: 'ارسال گروهی با تاپیک (Pub/Sub)',
    desc: 'عضویت پویا کاربران در موضوعات مختلف و ارسال هدفمند پیام به میلیون‌ها دستگاه تنها با یک درخواست REST API.',
  },
  {
    num: '۰۳',
    icon: BookOpen,
    title: 'مستندات شفاف برای توسعه‌دهندگان',
    desc: 'راه‌اندازی کامل SDK و ارسال اولین پوش نوتیفیکیشن از طریق REST API در کمتر از ۵ دقیقه با مثال‌های آماده.',
  },
];

const SDK_SNIPPETS: Record<
  SdkTabId,
  { label: string; meta: string; code: string }
> = {
  curl: {
    label: 'REST API (cURL)',
    meta: 'POST https://api.rcm.ir/v1/push',
    code: `curl -X POST https://api.rcm.ir/v1/push \\
  -H "Authorization: Bearer rcm_live_8f4c9a21e0b7..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": ["a6345d0278adc55d3474f5"],
    "notification": {
      "title": "تایید تراکنش",
      "body": "واریز مبلغ ۲,۵۰۰,۰۰۰ تومان با موفقیت انجام شد."
    },
    "data": { "orderId": "ORD-9421", "priority": "high" }
  }'`,
  },
  nodejs: {
    label: 'Node.js',
    meta: 'npm install rcm-push-sdk',
    code: `import { RCMClient } from 'rcm-push-sdk';

const rcm = new RCMClient({ apiKey: process.env.RCM_SECRET_KEY });

const result = await rcm.send({
  to: '/topics/breaking-orders',
  notification: {
    title: 'سفارش جدید ثبت شد',
    body: 'سفارش #۸۴۱۲ آماده ارسال در شعبه مرکزی است.',
  },
  ttl: 3600,
});

console.log('Dispatched in', result.latencyMs, 'ms');`,
  },
  android: {
    label: 'Android (Kotlin)',
    meta: 'implementation("ir.rcm:push-sdk:2.4.1")',
    code: `class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Works seamlessly on GMS & Non-GMS Android devices
        RCM.listen(this)

        lifecycleScope.launch(Dispatchers.IO) {
            val deviceToken = RCM.register(applicationContext)
            Log.d("RCM", "Device ID: $deviceToken")
        }
    }
}`,
  },
  web: {
    label: 'Web Push',
    meta: 'npm install rcm-web-sdk',
    code: `import RCM from 'rcm-web-sdk';

// Register current browser for instant push delivery
const deviceToken = await RCM.register({
  appId: 'rcm_app_66a91b2e4c',
});

RCM.setNotificationListener((payload) => {
  console.log('Push received:', payload.message);
});`,
  },
  flutter: {
    label: 'Flutter',
    meta: 'flutter pub add rcm_flutter',
    code: `import 'package:rcm_flutter/rcm_flutter.dart';

Future<void> initRcmPush() async {
  RcmPush.listen();
  final String deviceToken = await RcmPush.register();

  RcmPush.setNotificationListener((Map<String, dynamic> data) {
    print('RCM Message: \${data['message']}');
  });
}`,
  },
};

export const CapabilitiesAndEnterprise: React.FC<CapabilitiesAndEnterpriseProps> = ({
  activeSdkTab,
  onSelectSdkTab,
  onOpenEnterprise,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(SDK_SNIPPETS[activeSdkTab].code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handlePlatformClick = (target: SdkTabId) => {
    onSelectSdkTab(target);
    const docsEl = document.getElementById('docs');
    if (docsEl) {
      docsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 4. Core Capabilities Grid (3x2 on White Background) */}
      <section id="features" className="bg-white py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2D3138] text-balance leading-snug">
              ارسال مطمئن نوتیفیکیشن، دقیقاً در لحظه‌ای که مهم است
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#6B7280] leading-relaxed">
              معماری مهندسی‌شده برای تضمین تحویل پیام‌ها روی شبکه‌های موبایل و
              دستگاه‌های متنوع بدون وابستگی شکننده.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="p-6 rounded-xl border border-gray-200/80 bg-white hover:border-gray-300 transition-colors duration-150"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#FFF2F2] text-[#EB5757] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" strokeWidth={1.9} />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#2D3138] mb-2.5">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-7">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Supported Platforms & SDKs Strip (Soft Gray) */}
      <section className="bg-[#F7F8FA] border-y border-gray-200/70 py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-center text-lg sm:text-xl font-bold text-[#2D3138] mb-9">
            پشتیبانی کامل از پلتفرم‌ها و فریم‌ورک‌های محبوب
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3 sm:gap-4">
            {PLATFORMS.map((platform) => (
              <button
                key={platform.label}
                type="button"
                onClick={() => handlePlatformClick(platform.sdkTarget)}
                className="group flex flex-col items-center justify-center gap-2.5 py-4 px-2 rounded-lg bg-white border border-gray-200/80 hover:border-[#EB5757]/60 transition-colors duration-150 cursor-pointer"
                title={`مشاهده کد راه‌اندازی ${platform.label}`}
              >
                <span className="text-[#6B7280] group-hover:text-[#EB5757] transition-colors">
                  {platform.icon}
                </span>
                <span
                  dir="ltr"
                  className="text-xs font-medium text-[#2D3138] whitespace-nowrap"
                >
                  {platform.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Technical Deep-Dive Pillars + Quickstart API Docs (White Background) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col border-t border-gray-200 pt-7"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-[#EB5757] tabular-nums">
                      {pillar.num}
                    </span>
                    <Icon className="w-5 h-5 text-[#2D3138]" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-bold text-[#2D3138] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-7">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Inline 5-Minute Developer Quickstart Docs (#docs) */}
          <div id="docs" className="mt-16 pt-16 border-t border-gray-200/80">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
              <div>
                <p className="text-xs font-semibold text-[#EB5757] mb-2">
                  مستندات شروع سریع · کمتر از ۵ دقیقه
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#2D3138]">
                  اتصال SDK و ارسال اولین پوش نوتیفیکیشن
                </h3>
              </div>

              {/* Language Tabs */}
              <div
                className="flex items-center gap-1 p-1 bg-[#F7F8FA] border border-gray-200/80 rounded-lg overflow-x-auto"
                role="tablist"
                aria-label="انتخاب زبان برنامه‌نویسی"
              >
                {(Object.keys(SDK_SNIPPETS) as SdkTabId[]).map((tabKey) => {
                  const active = activeSdkTab === tabKey;
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onSelectSdkTab(tabKey)}
                      dir="ltr"
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#22252A] text-white'
                          : 'text-[#6B7280] hover:text-[#2D3138]'
                      }`}
                    >
                      {SDK_SNIPPETS[tabKey].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Code Block Container */}
            <div className="rounded-xl overflow-hidden bg-[#22252A] border border-gray-800 shadow-sm">
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#1B1E23] border-b border-white/10">
                <span className="ltr-mono text-xs text-gray-300 truncate">
                  {SDK_SNIPPETS[activeSdkTab].meta}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-200 hover:text-white bg-white/10 hover:bg-white/15 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1ABC9C]" />
                      <span className="text-[#1ABC9C]">کپی شد</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>کپی کد</span>
                    </>
                  )}
                </button>
              </div>
              <pre
                dir="ltr"
                className="p-5 sm:p-6 text-xs sm:text-[13px] leading-6 text-gray-100 overflow-x-auto font-mono"
              >
                <code>{SDK_SNIPPETS[activeSdkTab].code}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Enterprise Callout Band (Full-Width Dark Charcoal #22252A) */}
      <section id="enterprise" className="bg-[#22252A] text-white py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#1ABC9C] mb-3">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>زیرساخت اختصاصی و امنیت در سطح بانکی</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                نسخه سازمانی <span dir="ltr" className="inline-block">RCM</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-gray-300 leading-8 max-w-2xl">
                امکان استقرار اختصاصی روی سرورهای سازمان شما (On-Premises)،
                پشتیبانی از شبکه‌های ایزوله و داخلی، تضمین آپتایم ۹۹.۹۹۵٪ (SLA)
                و پشتیبانی فنی ۲۴/۷ توسط مهندسان ارشد زیرساخت.
              </p>

              {/* Quantitative Proof Strip */}
              <div className="mt-8 grid grid-cols-3 gap-6 max-w-xl pt-6 border-t border-white/10">
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white tabular-nums">
                    ۹۹.۹۹۵٪
                  </div>
                  <div className="mt-1 text-xs text-gray-400">
                    تضمین پایداری SLA
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white tabular-nums">
                    ۲۴/۷
                  </div>
                  <div className="mt-1 text-xs text-gray-400">
                    پشتیبانی مهندسی اختصاصی
                  </div>
                </div>
                <div>
                  <div
                    dir="ltr"
                    className="text-lg sm:text-xl font-bold text-white text-right"
                  >
                    On-Premises
                  </div>
                  <div className="mt-1 text-xs text-gray-400">
                    استقرار روی دیتاسنتر داخلی
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={onOpenEnterprise}
                className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                درخواست مشاوره سازمانی
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
