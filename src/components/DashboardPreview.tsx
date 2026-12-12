import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  BarChart3,
  Send,
  Copy,
  Check,
  Eye,
  EyeOff,
  Plus,
  Search,
  KeyRound,
  Smartphone,
  Settings,
  LayoutDashboard,
} from 'lucide-react';
import { BrandMark } from './BrandMark';

type ConsoleTab = 'overview' | 'apikeys' | 'send' | 'devices' | 'settings';

const MINI_BAR_DATA = [
  { v: 42 },
  { v: 58 },
  { v: 52 },
  { v: 71 },
  { v: 64 },
  { v: 83 },
  { v: 95 },
];

const SPARKLINE_DATA = [
  { v: 78 },
  { v: 81 },
  { v: 79 },
  { v: 85 },
  { v: 88 },
  { v: 91 },
  { v: 94 },
];

const ACQUISITION_7D = [
  { day: 'شنبه', devices: 118200 },
  { day: 'یکشنبه', devices: 120150 },
  { day: 'دوشنبه', devices: 121900 },
  { day: 'سه‌شنبه', devices: 123600 },
  { day: 'چهارشنبه', devices: 125400 },
  { day: 'پنج‌شنبه', devices: 127100 },
  { day: 'جمعه', devices: 128450 },
];

const ACQUISITION_30D = [
  { day: 'هفته ۱', devices: 96400 },
  { day: 'هفته ۲', devices: 105800 },
  { day: 'هفته ۳', devices: 116900 },
  { day: 'هفته ۴', devices: 128450 },
];

const DELIVERY_7D = [
  { day: 'شنبه', sent: 420000, delivered: 419200 },
  { day: 'یکشنبه', sent: 465000, delivered: 464100 },
  { day: 'دوشنبه', sent: 448000, delivered: 447150 },
  { day: 'سه‌شنبه', sent: 512000, delivered: 511050 },
  { day: 'چهارشنبه', sent: 538000, delivered: 536980 },
  { day: 'پنج‌شنبه', sent: 495000, delivered: 494120 },
  { day: 'جمعه', sent: 562000, delivered: 560910 },
];

const DELIVERY_30D = [
  { day: 'هفته ۱', sent: 2840000, delivered: 2834200 },
  { day: 'هفته ۲', sent: 3120000, delivered: 3113800 },
  { day: 'هفته ۳', sent: 3490000, delivered: 3483100 },
  { day: 'هفته ۴', sent: 3820000, delivered: 3812600 },
];

interface ApiKeyItem {
  id: string;
  name: string;
  key: string;
  created: string;
  scope: string;
}

const INITIAL_KEYS: ApiKeyItem[] = [
  {
    id: 'k1',
    name: 'سرور پروداکشن اصلی',
    key: 'rcm_live_8f4c9a21e0b77d3f12a40e9c',
    created: '۱۴۰۴/۰۸/۱۲',
    scope: 'ارسال + مدیریت تاپیک',
  },
  {
    id: 'k2',
    name: 'سرویس تراکنش بانکی',
    key: 'rcm_live_3c71b09d44e2a8915f0b61de',
    created: '۱۴۰۴/۰۹/۰۳',
    scope: 'ارسال با اولویت بالا',
  },
];

const SAMPLE_DEVICES = [
  {
    token: 'a6345d0278adc55d3474f5',
    platform: 'Android (Non-GMS)',
    status: 'متصل',
    lastSeen: 'هم‌اکنون',
  },
  {
    token: 'web_9f4c2a81e7b03d5512a9',
    platform: 'Web Push (Chrome)',
    status: 'متصل',
    lastSeen: '۱۲ ثانیه پیش',
  },
  {
    token: 'ios_4d89e10c72fb39a1102c',
    platform: 'iOS 18.2',
    status: 'متصل',
    lastSeen: '۱ دقیقه پیش',
  },
  {
    token: 'flt_7b12c94a01ee54d89c31',
    platform: 'Flutter (Android)',
    status: 'در انتظار',
    lastSeen: '۸ دقیقه پیش',
  },
];

function toPersianNum(num: number): string {
  return num.toLocaleString('fa-IR');
}

export const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ConsoleTab>('overview');
  const [range, setRange] = useState<'7d' | '30d'>('7d');

  // API Keys state
  const [apiKeys, setApiKeys] = useState<ApiKeyItem[]>(INITIAL_KEYS);
  const [revealedKeyId, setRevealedKeyId] = useState<string | null>(null);
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  // Quick send state
  const [quickTarget, setQuickTarget] = useState('/topics/all-users');
  const [quickMessage, setQuickMessage] = useState(
    'به‌روزرسانی نسخه ۳.۲ اپلیکیشن منتشر شد.'
  );
  const [quickSentNotice, setQuickSentNotice] = useState<string | null>(null);

  // Devices filter state
  const [deviceQuery, setDeviceQuery] = useState('');

  // Settings state
  const [webhookEnabled, setWebhookEnabled] = useState(true);
  const [autoRetry, setAutoRetry] = useState(true);
  const [ttlHours, setTtlHours] = useState('24');
  const [settingsSaved, setSettingsSaved] = useState(false);

  const acquisitionData = range === '7d' ? ACQUISITION_7D : ACQUISITION_30D;
  const deliveryData = range === '7d' ? DELIVERY_7D : DELIVERY_30D;

  const filteredDevices = SAMPLE_DEVICES.filter(
    (d) =>
      d.token.toLowerCase().includes(deviceQuery.toLowerCase()) ||
      d.platform.toLowerCase().includes(deviceQuery.toLowerCase())
  );

  const handleCopyKey = (item: ApiKeyItem) => {
    navigator.clipboard?.writeText(item.key);
    setCopiedKeyId(item.id);
    setTimeout(() => setCopiedKeyId(null), 1600);
  };

  const handleCreateKey = () => {
    const randomHex = Array.from({ length: 16 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('');
    const newItem: ApiKeyItem = {
      id: `k_${Date.now()}`,
      name: `کلید سرویس #${toPersianNum(apiKeys.length + 1)}`,
      key: `rcm_live_${randomHex}`,
      created: 'امروز',
      scope: 'ارسال پیام',
    };
    setApiKeys((prev) => [newItem, ...prev]);
    setRevealedKeyId(newItem.id);
  };

  const handleQuickSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickMessage.trim()) return;
    setQuickSentNotice(
      `پیام با موفقیت برای ${quickTarget} در صف ارسال قرار گرفت (زمان پردازش: ۲۹ میلی‌ثانیه).`
    );
    setTimeout(() => setQuickSentNotice(null), 4000);
  };

  const TABS: { id: ConsoleTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'نمای کلی', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { id: 'apikeys', label: 'کلیدهای API', icon: <KeyRound className="w-3.5 h-3.5" /> },
    { id: 'send', label: 'ارسال پیام', icon: <Send className="w-3.5 h-3.5" /> },
    { id: 'devices', label: 'دستگاه‌ها', icon: <Smartphone className="w-3.5 h-3.5" /> },
    { id: 'settings', label: 'تنظیمات', icon: <Settings className="w-3.5 h-3.5" /> },
  ];

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2D3138] text-balance">
            پایش لحظه‌ای نرخ تحویل و رشد دستگاه‌ها
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-[#6B7280] leading-relaxed">
            وضعیت دقیق ارسال پیام‌ها، کاربران متصل و روند جذب دستگاه‌ها را از
            طریق پنل تحت وب مشاهده کنید.
          </p>
        </div>

        {/* Interactive Browser Window Frame */}
        <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_12px_40px_-15px_rgba(34,37,42,0.12)] overflow-hidden">
          {/* Subtle Browser Window Chrome */}
          <div className="bg-[#F7F8FA] border-b border-gray-200 px-4 py-2.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
            </div>
            <div
              dir="ltr"
              className="text-[11px] font-mono text-gray-500 bg-white border border-gray-200/80 rounded-md px-3 py-1 truncate max-w-[260px] sm:max-w-sm"
            >
              https://dashboard.rcm.ir/apps/production
            </div>
            <div className="w-10 hidden sm:block" aria-hidden="true" />
          </div>

          {/* Dashboard Inner Top Bar */}
          <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center justify-between">
              <BrandMark variant="light" size="sm" />
              <span className="md:hidden text-xs text-[#6B7280]">
                اپلیکیشن اصلی
              </span>
            </div>

            <div
              className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0"
              role="tablist"
              aria-label="تب‌های پیش‌نمایش پنل مدیریت"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#FFF1F1] text-[#EB5757]'
                        : 'text-[#6B7280] hover:text-[#2D3138] hover:bg-[#F7F8FA]'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dashboard Inner Content Area */}
          <div className="bg-[#F7F8FA]/70 p-4 sm:p-6 lg:p-7">
            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Subheader & Range Filter */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#6B7280]">
                    اپلیکیشن: <strong className="text-[#2D3138]">اپلیکیشن پرداخت نوا</strong> · میانگین تحویل:{' '}
                    <span className="text-[#159A80] font-semibold tabular-nums">
                      ۹۹.۸٪
                    </span>
                  </div>
                  <div className="inline-flex items-center p-0.5 bg-white border border-gray-200 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setRange('7d')}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        range === '7d'
                          ? 'bg-[#22252A] text-white'
                          : 'text-[#6B7280] hover:text-[#2D3138]'
                      }`}
                    >
                      ۷ روز اخیر
                    </button>
                    <button
                      type="button"
                      onClick={() => setRange('30d')}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        range === '30d'
                          ? 'bg-[#22252A] text-white'
                          : 'text-[#6B7280] hover:text-[#2D3138]'
                      }`}
                    >
                      ۳۰ روز اخیر
                    </button>
                  </div>
                </div>

                {/* 4 KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* KPI 1: Active Devices (White + Coral mini bar chart) */}
                  <div className="bg-white border border-gray-200/90 rounded-xl p-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#6B7280]">
                        دستگاه‌های فعال
                      </p>
                      <p className="mt-2 text-2xl font-bold text-[#2D3138] tabular-nums">
                        ۱۲۸,۴۵۰
                      </p>
                      <p className="mt-1 text-[11px] text-[#159A80] tabular-nums">
                        +۸.۴٪ نسبت به هفته قبل
                      </p>
                    </div>
                    <div className="w-20 h-12 shrink-0" dir="ltr">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={MINI_BAR_DATA}>
                          <Bar
                            dataKey="v"
                            fill="#EB5757"
                            radius={[2, 2, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* KPI 2: Account Credit (Solid Teal #1ABC9C) */}
                  <div className="bg-[#1ABC9C] text-white rounded-xl p-5 flex flex-col justify-between">
                    <p className="text-xs font-medium text-white/85">
                      اعتبار حساب
                    </p>
                    <p className="mt-2 text-2xl font-bold tabular-nums">
                      ۴,۸۵۰,۰۰۰{' '}
                      <span className="text-xs font-normal text-white/90">
                        تومان
                      </span>
                    </p>
                    <p className="mt-1 text-[11px] text-white/85">
                      کافی برای حدود ۴۵ روز آینده
                    </p>
                  </div>

                  {/* KPI 3: Queued Messages (Solid Coral #EB5757) */}
                  <div className="bg-[#EB5757] text-white rounded-xl p-5 flex flex-col justify-between">
                    <p className="text-xs font-medium text-white/85">
                      پیام‌های در صف
                    </p>
                    <p className="mt-2 text-2xl font-bold tabular-nums">
                      ۱,۲۴۰
                    </p>
                    <p className="mt-1 text-[11px] text-white/85">
                      میانگین تخلیه صف: ۳۸ میلی‌ثانیه
                    </p>
                  </div>

                  {/* KPI 4: Connected Devices (White + Teal sparkline) */}
                  <div className="bg-white border border-gray-200/90 rounded-xl p-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#6B7280]">
                        دستگاه‌های متصل
                      </p>
                      <p className="mt-2 text-2xl font-bold text-[#2D3138] tabular-nums">
                        ۹۴,۱۲۰
                      </p>
                      <p className="mt-1 text-[11px] text-[#6B7280] tabular-nums">
                        ۷۳.۳٪ آنلاین هم‌زمان
                      </p>
                    </div>
                    <div className="w-20 h-12 shrink-0" dir="ltr">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={SPARKLINE_DATA}>
                          <Area
                            type="monotone"
                            dataKey="v"
                            stroke="#1ABC9C"
                            strokeWidth={2}
                            fill="#1ABC9C"
                            fillOpacity={0.18}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* 2 Side-by-Side Interactive Area Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Chart 1: Device Acquisition */}
                  <div className="bg-white border border-gray-200/90 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-bold text-[#2D3138]">
                        روند جذب دستگاه‌ها
                      </h3>
                      <span className="text-xs text-[#6B7280] tabular-nums">
                        کل دستگاه‌های ثبت‌شده
                      </span>
                    </div>
                    <div className="h-56 w-full" dir="ltr">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={acquisitionData}
                          margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient
                              id="coralGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#EB5757"
                                stopOpacity={0.28}
                              />
                              <stop
                                offset="95%"
                                stopColor="#EB5757"
                                stopOpacity={0.02}
                              />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#ECEEF2"
                          />
                          <XAxis
                            dataKey="day"
                            tick={{ fontSize: 11, fill: '#6B7280' }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tick={{ fontSize: 11, fill: '#6B7280' }}
                            axisLine={false}
                            tickLine={false}
                            width={52}
                            tickFormatter={(val) =>
                              `${Math.round(val / 1000)}k`
                            }
                          />
                          <Tooltip
                            content={({ active, payload, label }) => {
                              if (!active || !payload?.length) return null;
                              return (
                                <div
                                  dir="rtl"
                                  className="bg-[#22252A] text-white text-xs rounded-lg px-3 py-2 shadow-lg border border-white/10"
                                >
                                  <div className="text-gray-300 mb-1">
                                    {label}
                                  </div>
                                  <div className="font-semibold tabular-nums">
                                    دستگاه‌های فعال:{' '}
                                    {toPersianNum(Number(payload[0].value))}
                                  </div>
                                </div>
                              );
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="devices"
                            stroke="#EB5757"
                            strokeWidth={2.2}
                            fill="url(#coralGradient)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 2: Notification Delivery Rate */}
                  <div className="bg-white border border-gray-200/90 rounded-xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <h3 className="text-sm font-bold text-[#2D3138]">
                        نرخ تحویل نوتیفیکیشن
                      </h3>
                      <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-xs bg-[#EB5757]" />
                          ارسال‌شده
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-xs bg-[#1ABC9C]" />
                          تحویل‌شده (۹۹.۸٪)
                        </span>
                      </div>
                    </div>
                    <div className="h-56 w-full" dir="ltr">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={deliveryData}
                          margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient
                              id="tealGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#1ABC9C"
                                stopOpacity={0.3}
                              />
                              <stop
                                offset="95%"
                                stopColor="#1ABC9C"
                                stopOpacity={0.03}
                              />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#ECEEF2"
                          />
                          <XAxis
                            dataKey="day"
                            tick={{ fontSize: 11, fill: '#6B7280' }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tick={{ fontSize: 11, fill: '#6B7280' }}
                            axisLine={false}
                            tickLine={false}
                            width={54}
                            tickFormatter={(val) =>
                              val >= 1000000
                                ? `${(val / 1000000).toFixed(1)}M`
                                : `${Math.round(val / 1000)}k`
                            }
                          />
                          <Tooltip
                            content={({ active, payload, label }) => {
                              if (!active || !payload?.length) return null;
                              const sentVal = Number(payload[0]?.value ?? 0);
                              const delVal = Number(payload[1]?.value ?? 0);
                              const rate =
                                sentVal > 0
                                  ? ((delVal / sentVal) * 100).toFixed(2)
                                  : '99.80';
                              return (
                                <div
                                  dir="rtl"
                                  className="bg-[#22252A] text-white text-xs rounded-lg px-3.5 py-2.5 shadow-lg border border-white/10 space-y-1"
                                >
                                  <div className="text-gray-300 font-medium">
                                    {label}
                                  </div>
                                  <div className="tabular-nums text-rose-300">
                                    ارسال‌شده: {toPersianNum(sentVal)}
                                  </div>
                                  <div className="tabular-nums text-emerald-300">
                                    تحویل‌شده: {toPersianNum(delVal)}
                                  </div>
                                  <div className="pt-1 border-t border-white/10 text-[11px] text-gray-200 tabular-nums">
                                    نرخ موفقیت: {rate}٪
                                  </div>
                                </div>
                              );
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="sent"
                            stroke="#EB5757"
                            strokeWidth={2}
                            strokeDasharray="4 3"
                            fill="transparent"
                          />
                          <Area
                            type="monotone"
                            dataKey="delivered"
                            stroke="#1ABC9C"
                            strokeWidth={2.2}
                            fill="url(#tealGradient)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: API KEYS */}
            {activeTab === 'apikeys' && (
              <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-sm font-bold text-[#2D3138]">
                      کلیدهای احراز هویت REST API
                    </h3>
                    <p className="text-xs text-[#6B7280] mt-1">
                      از این کلیدها برای ارسال پیام از سرور بک‌اند خود استفاده
                      کنید.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCreateKey}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>ساخت کلید جدید</span>
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {apiKeys.map((item) => {
                    const isRevealed = revealedKeyId === item.id;
                    const masked = `${item.key.slice(0, 12)}••••••••••••`;
                    return (
                      <div
                        key={item.id}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#2D3138]">
                            {item.name}
                          </div>
                          <div className="text-xs text-[#6B7280] mt-0.5">
                            {item.scope} · ایجاد: {item.created}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <code className="ltr-mono text-xs bg-[#F7F8FA] border border-gray-200 px-3 py-1.5 rounded-md text-[#2D3138]">
                            {isRevealed ? item.key : masked}
                          </code>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedKeyId(isRevealed ? null : item.id)
                            }
                            className="p-2 text-[#6B7280] hover:text-[#2D3138] hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
                            aria-label="نمایش یا مخفی کردن کلید"
                          >
                            {isRevealed ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopyKey(item)}
                            className="p-2 text-[#6B7280] hover:text-[#2D3138] hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
                            aria-label="کپی کلید API"
                          >
                            {copiedKeyId === item.id ? (
                              <Check className="w-4 h-4 text-[#1ABC9C]" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: QUICK SEND */}
            {activeTab === 'send' && (
              <form
                onSubmit={handleQuickSend}
                className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 max-w-2xl"
              >
                <h3 className="text-sm font-bold text-[#2D3138] mb-4">
                  ارسال سریع نوتیفیکیشن از پنل
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#2D3138] mb-1.5">
                      مقصد ارسال (تاپیک یا شناسه دستگاه)
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={quickTarget}
                      onChange={(e) => setQuickTarget(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs font-mono border border-gray-200 rounded-lg focus:border-[#EB5757] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2D3138] mb-1.5">
                      متن پیام
                    </label>
                    <textarea
                      rows={3}
                      value={quickMessage}
                      onChange={(e) => setQuickMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:border-[#EB5757] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#EB5757] hover:bg-[#D94646] rounded-lg transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>ارسال آزمایشی در پنل</span>
                    </button>
                    {quickSentNotice && (
                      <span className="text-xs font-medium text-[#159A80]">
                        {quickSentNotice}
                      </span>
                    )}
                  </div>
                </div>
              </form>
            )}

            {/* TAB 4: DEVICES */}
            {activeTab === 'devices' && (
              <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <h3 className="text-sm font-bold text-[#2D3138]">
                    دستگاه‌های ثبت‌شده اخیر
                  </h3>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={deviceQuery}
                      onChange={(e) => setDeviceQuery(e.target.value)}
                      placeholder="جستجو بر اساس شناسه یا پلتفرم..."
                      className="w-full pr-9 pl-3 py-2 text-xs border border-gray-200 rounded-lg focus:border-[#EB5757] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead>
                      <tr className="border-b border-gray-200 text-[#6B7280]">
                        <th className="py-2.5 font-medium">شناسه دستگاه</th>
                        <th className="py-2.5 font-medium">پلتفرم</th>
                        <th className="py-2.5 font-medium">وضعیت اتصال</th>
                        <th className="py-2.5 font-medium">آخرین فعالیت</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredDevices.map((dev) => (
                        <tr key={dev.token} className="hover:bg-[#F7F8FA]/80">
                          <td className="py-3">
                            <span className="ltr-mono text-[#2D3138]">
                              {dev.token}
                            </span>
                          </td>
                          <td className="py-3 text-[#6B7280]" dir="ltr">
                            <span className="block text-right">
                              {dev.platform}
                            </span>
                          </td>
                          <td className="py-3">
                            <span
                              className={
                                dev.status === 'متصل'
                                  ? 'text-[#159A80] font-medium'
                                  : 'text-[#6B7280]'
                              }
                            >
                              {dev.status}
                            </span>
                          </td>
                          <td className="py-3 text-[#6B7280] tabular-nums">
                            {dev.lastSeen}
                          </td>
                        </tr>
                      ))}
                      {filteredDevices.length === 0 && (
                        <tr>
                          <td
                            colSpan={4}
                            className="py-8 text-center text-[#6B7280]"
                          >
                            دستگاهی با این مشخصات یافت نشد.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 5: SETTINGS */}
            {activeTab === 'settings' && (
              <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 max-w-2xl space-y-5">
                <h3 className="text-sm font-bold text-[#2D3138]">
                  تنظیمات تحویل و وب‌هوک
                </h3>

                <label className="flex items-center justify-between gap-4 cursor-pointer">
                  <div>
                    <div className="text-xs font-semibold text-[#2D3138]">
                      وب‌هوک گزارش تحویل لحظه‌ای (Delivery Receipts)
                    </div>
                    <div className="text-xs text-[#6B7280] mt-0.5">
                      ارسال تاییدیه دریافت هر پیام به سرور بک‌اند شما
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={webhookEnabled}
                    onChange={(e) => setWebhookEnabled(e.target.checked)}
                    className="w-4 h-4 accent-[#1ABC9C]"
                  />
                </label>

                <label className="flex items-center justify-between gap-4 cursor-pointer pt-4 border-t border-gray-100">
                  <div>
                    <div className="text-xs font-semibold text-[#2D3138]">
                      تلاش مجدد هوشمند در قطعی شبکه
                    </div>
                    <div className="text-xs text-[#6B7280] mt-0.5">
                      نگهداری پیام در صف تا اتصال مجدد دستگاه کاربر
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={autoRetry}
                    onChange={(e) => setAutoRetry(e.target.checked)}
                    className="w-4 h-4 accent-[#1ABC9C]"
                  />
                </label>

                <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <label className="text-xs font-semibold text-[#2D3138]">
                      مدت نگهداری پیام آفلاین (TTL):
                    </label>
                    <select
                      value={ttlHours}
                      onChange={(e) => setTtlHours(e.target.value)}
                      className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-white"
                    >
                      <option value="1">۱ ساعت</option>
                      <option value="24">۲۴ ساعت</option>
                      <option value="72">۷۲ ساعت</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSettingsSaved(true);
                      setTimeout(() => setSettingsSaved(false), 2500);
                    }}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#22252A] hover:bg-[#32363E] rounded-lg transition-colors cursor-pointer"
                  >
                    {settingsSaved ? 'تنظیمات ذخیره شد ✓' : 'ذخیره تنظیمات'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 2 Concise Callouts Below the Preview */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="flex items-start gap-4 p-5 rounded-xl bg-[#F7F8FA] border border-gray-200/70">
            <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 text-[#1ABC9C] flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#2D3138]">
                گزارش‌های دقیق و لحظه‌ای
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#6B7280] leading-6">
                تفکیک کامل پیام‌های ارسال‌شده، تحویل‌شده و وضعیت آنلاین دستگاه‌ها
                با قابلیت خروجی و اتصال به سیستم‌های مانیتورینگ.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-xl bg-[#F7F8FA] border border-gray-200/70">
            <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 text-[#EB5757] flex items-center justify-center shrink-0">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#2D3138]">
                ابزار ارسال مستقیم از پنل
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#6B7280] leading-6">
                ارسال فوری نوتیفیکیشن به یک دستگاه خاص یا میلیون‌ها عضو یک
                تاپیک، مستقیماً از پنل مدیریت بدون نیاز به نوشتن کد.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
