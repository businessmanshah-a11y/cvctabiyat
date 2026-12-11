"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpLeft,
  Building2,
  Cpu,
  Factory,
  Network,
  Sparkles,
  Store,
  Truck,
  Wallet,
} from "lucide-react";

interface RadialNode {
  id: string;
  title: string;
  enTitle: string;
  accent: string;
  badgeBg: string;
  badgeText: string;
  summary: string;
  pilotHighlight: string;
  href: string;
  ctaLabel: string;
  items: { label: string; tag?: string }[];
  icon: "factory" | "truck" | "store" | "hub" | "cpu" | "wallet";
}

const RADIAL_NODES: RadialNode[] = [
  {
    id: "production",
    title: "تولید و صنایع غذایی",
    enTitle: "Food & Manufacturing",
    accent: "#1F6B43",
    badgeBg: "bg-[#DCEBE2]",
    badgeText: "text-[#133A27]",
    summary: "خطوط صنعتی تولید، بسته‌بندی و آزمایشگاه‌های کنترل کیفیت و R&D هلدینگ طبیعت.",
    pilotHighlight: "بستر پایلوت خط تولید، بینایی ماشین و بسته‌بندی پایدار",
    href: "/challenges/waste-inventory/",
    ctaLabel: "چالش مرتبط تولید و انبار",
    icon: "factory",
    items: [
      { label: "کارخانه‌های صنایع غذایی" },
      { label: "آزمایشگاه R&D و کیفیت" },
      { label: "بسته‌بندی هوشمند" },
      { label: "FoodTech" },
    ],
  },
  {
    id: "logistics",
    title: "لجستیک و زنجیره سرد",
    enTitle: "Cold-Chain & Fleet",
    accent: "#133A27",
    badgeBg: "bg-[#DCEBE2]",
    badgeText: "text-[#133A27]",
    summary: "ناوگان حمل‌ونقل شهری و بین‌شهری یخچال‌دار و سردخانه‌های منطقه‌ای سراسر کشور.",
    pilotHighlight: "اجرای پایلوت میدانی روی +۲۵۰ ناوگان فعال",
    href: "/challenges/fleet-routing/",
    ctaLabel: "فراخوان بهینه‌سازی ناوگان",
    icon: "truck",
    items: [
      { label: "+۲۵۰ ناوگان فعال" },
      { label: "سردخانه‌های منطقه‌ای" },
      { label: "ردیاب‌یار", tag: "پورتفولیو" },
      { label: "انبارپالس", tag: "پورتفولیو" },
    ],
  },
  {
    id: "retail",
    title: "توزیع مویرگی و B2B",
    enTitle: "Distribution & Retail",
    accent: "#1F5B3C",
    badgeBg: "bg-[#EEF4F0]",
    badgeText: "text-[#133A27]",
    summary: "شبکه گسترده پخش سراسری در بیش از ۵۰ شعبه و اتصال مستقیم به هزاران نقطه فروش.",
    pilotHighlight: "تست کمپین‌های B2B و وفادارسازی در ۵۰۰+ فروشگاه",
    href: "/challenges/retail-loyalty/",
    ctaLabel: "فراخوان خرده‌فروشی",
    icon: "store",
    items: [
      { label: "+۵۰ شعبه پخش سراسری" },
      { label: "شبکه فروشگاه‌های همکار" },
      { label: "سفارش‌نت", tag: "پورتفولیو" },
      { label: "تجارت B2B" },
    ],
  },
  {
    id: "innovation-hub",
    title: "زیرساخت و مرکز نوآوری",
    enTitle: "Innovation Infrastructure",
    accent: "#1F6B43",
    badgeBg: "bg-[#DCEBE2]",
    badgeText: "text-[#133A27]",
    summary: "بازوی نوآوری باز، استارتاپ استودیو، کمیته پذیرش، شبکه منتورها و جایزه نوآوری هلدینگ.",
    pilotHighlight: "همراهی کامل از کشف مسئله تا قرارداد تجاری و Spin-off",
    href: "/startup-studio/",
    ctaLabel: "استارتاپ استودیو",
    icon: "hub",
    items: [
      { label: "طبیعت‌لب CVC" },
      { label: "استارتاپ استودیو" },
      { label: "شبکه منتورها" },
      { label: "جایزه نوآوری طبیعت" },
    ],
  },
  {
    id: "ai-data",
    title: "فناوری، هوش مصنوعی و داده",
    enTitle: "AI & Enterprise Data",
    accent: "#133A27",
    badgeBg: "bg-[#EEF4F0]",
    badgeText: "text-[#133A27]",
    summary: "بهره‌گیری از داده‌های واقعی فروش و عملیات برای ساخت مدل‌های پیش‌بینی و اتوماسیون.",
    pilotHighlight: "دسترسی به دیتای ناشناس‌سازی‌شده فروش و یکپارچه‌سازی ERP",
    href: "/investment-thesis/",
    ctaLabel: "تز سرمایه‌گذاری AI",
    icon: "cpu",
    items: [
      { label: "پیش‌بینی تقاضا" },
      { label: "تحلیل سبد خرید" },
      { label: "بینایی ماشین صنعتی" },
      { label: "اتصال ERP و API" },
    ],
  },
  {
    id: "capital",
    title: "سرمایه هوشمند و رشد",
    enTitle: "Smart Capital & Scale",
    accent: "#C82829",
    badgeBg: "bg-[#FBE9E9]",
    badgeText: "text-[#C82829]",
    summary: "تأمین مالی بذری و پیش‌بذری همراه با دسترسی مستقیم به اولین مشتری بزرگ سازمانی.",
    pilotHighlight: "بلیت ۳ تا ۲۰ میلیارد تومان در مراحل Pre-Seed و Seed",
    href: "/apply/",
    ctaLabel: "ارسال طرح سرمایه‌گذاری",
    icon: "wallet",
    items: [
      { label: "۳ تا ۲۰ میلیارد تومان" },
      { label: "Pre-Seed & Seed" },
      { label: "بودجه پایلوت تضمینی" },
      { label: "قرارداد تجاری سریع" },
    ],
  },
];

function NodeIcon({ kind, className }: { kind: RadialNode["icon"]; className?: string }) {
  switch (kind) {
    case "factory":
      return <Factory className={className} />;
    case "truck":
      return <Truck className={className} />;
    case "store":
      return <Store className={className} />;
    case "hub":
      return <Network className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "wallet":
      return <Wallet className={className} />;
  }
}

export function EcosystemRadialMap() {
  const [activeId, setActiveId] = useState<string>("production");
  const activeNode = RADIAL_NODES.find((n) => n.id === activeId) || RADIAL_NODES[0];

  const topNode = RADIAL_NODES[0]; // production
  const topRight = RADIAL_NODES[1]; // logistics
  const bottomRight = RADIAL_NODES[2]; // retail
  const bottomNode = RADIAL_NODES[3]; // innovation-hub
  const bottomLeft = RADIAL_NODES[4]; // ai-data
  const topLeft = RADIAL_NODES[5]; // capital

  const renderCard = (node: RadialNode, compact = false) => {
    const isActive = activeId === node.id;
    return (
      <button
        key={node.id}
        type="button"
        onClick={() => setActiveId(node.id)}
        onMouseEnter={() => setActiveId(node.id)}
        className={`group w-full cursor-pointer rounded-[22px] border p-4 text-right transition-all duration-300 ${
          isActive
            ? "border-[#1F6B43]/50 bg-white shadow-[0_20px_48px_-22px_rgba(19,58,39,0.28)] ring-2 ring-[#1F6B43]/15 -translate-y-0.5"
            : "border-[#133A27]/10 bg-white/92 shadow-xs hover:border-[#1F6B43]/30 hover:bg-white"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition ${
                isActive ? "bg-[#133A27] text-white" : `${node.badgeBg} ${node.badgeText}`
              }`}
            >
              <NodeIcon kind={node.icon} className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[14.5px] font-extrabold leading-tight text-[#133A27]">{node.title}</h3>
              <span dir="ltr" className="block text-right text-[10px] font-semibold text-[#4B5F54]">
                {node.enTitle}
              </span>
            </div>
          </div>
          <span
            className={`h-2 w-2 shrink-0 rounded-full transition ${
              isActive ? "bg-[#1F6B43] ring-4 ring-[#1F6B43]/20" : "bg-[#BBD8C7]"
            }`}
          />
        </div>

        <div className={`mt-3 flex flex-wrap gap-1.5 ${compact ? "" : ""}`}>
          {node.items.map((it) => (
            <span
              key={it.label}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                it.tag
                  ? "border border-[#1F6B43]/25 bg-[#DCEBE2]/75 text-[#133A27]"
                  : "border border-[#133A27]/8 bg-[#F8FAF8] text-[#4A5E53]"
              }`}
            >
              <span>{it.label}</span>
              {it.tag && (
                <span className="rounded-full bg-[#133A27] px-1.5 py-0.2 text-[9px] text-white">
                  {it.tag}
                </span>
              )}
            </span>
          ))}
        </div>
      </button>
    );
  };

  return (
    <div className="glass-panel-sage relative overflow-hidden rounded-[32px] p-5 sm:p-8 lg:p-10">
      {/* Header inside Map Canvas */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-[11.5px] font-bold text-[#1F6B43] shadow-xs">
            <Sparkles className="h-3.5 w-3.5" />
            نقشه تعاملی اکوسیستم نوآوری
          </span>
          <h2 className="mt-2.5 text-[22px] font-extrabold text-[#133A27] sm:text-[28px]">
            معماری یکپارچه اکوسیستم هلدینگ طبیعت
          </h2>
          <p className="mt-1 text-[13.5px] text-[#4A5E53]">
            روی هر خوشه کلیک یا اشاره کنید تا ظرفیت پایلوت و مسیر اتصال آن را ببینید.
          </p>
        </div>
        <span className="hidden rounded-full border border-[#133A27]/12 bg-white/85 px-4 py-1.5 text-[12px] font-semibold text-[#133A27] sm:inline-flex items-center gap-2">
          <Building2 className="h-3.5 w-3.5 text-[#1F6B43]" />
          ۶ خوشه کلیدی · متصل به هسته طبیعت‌لب
        </span>
      </div>

      {/* DESKTOP RADIAL HUB-AND-SPOKE MAP */}
      <div className="relative hidden lg:block">
        {/* Background Concentric Orbital Rings + Spoke Connector SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1100 640"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Outer dashed orbital ring */}
          <circle
            cx="550"
            cy="320"
            r="255"
            fill="none"
            stroke="#1F6B43"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          {/* Inner solid orbital ring */}
          <circle
            cx="550"
            cy="320"
            r="165"
            fill="none"
            stroke="#133A27"
            strokeOpacity="0.12"
            strokeWidth="1.5"
          />

          {/* 6 Radial Spokes from Center (550, 320) */}
          {[
            { id: "production", x2: 550, y2: 115 },
            { id: "logistics", x2: 815, y2: 205 },
            { id: "retail", x2: 815, y2: 435 },
            { id: "innovation-hub", x2: 550, y2: 525 },
            { id: "ai-data", x2: 285, y2: 435 },
            { id: "capital", x2: 285, y2: 205 },
          ].map((spoke) => {
            const active = activeId === spoke.id;
            return (
              <g key={spoke.id}>
                <line
                  x1="550"
                  y1="320"
                  x2={spoke.x2}
                  y2={spoke.y2}
                  stroke={active ? "#1F6B43" : "#133A27"}
                  strokeOpacity={active ? 0.7 : 0.18}
                  strokeWidth={active ? 2.5 : 1.5}
                />
                <circle
                  cx={spoke.x2}
                  cy={spoke.y2}
                  r={active ? 6 : 4}
                  fill={active ? "#1F6B43" : "#BBD8C7"}
                />
              </g>
            );
          })}
        </svg>

        {/* 3 Explicit Rows: Guaranteed Dead-Center Hub + 6 Symmetric Orbiting Clusters */}
        <div className="relative z-10 space-y-6 py-2">
          {/* Row 1: Top Center Node */}
          <div className="mx-auto w-full max-w-[380px]">{renderCard(topNode)}</div>

          {/* Row 2: Right (RTL start) | Dead-Center Medallion | Left (RTL end) */}
          <div className="grid grid-cols-12 items-center gap-6">
            <div className="col-span-4 space-y-6">
              {renderCard(topRight)}
              {renderCard(bottomRight)}
            </div>

            <div className="col-span-4 flex items-center justify-center py-4">
              <div className="relative flex h-[236px] w-[236px] flex-col items-center justify-center rounded-full border-[6px] border-[#DCEBE2] bg-gradient-to-br from-[#133A27] via-[#1B5436] to-[#123322] p-6 text-center text-white shadow-[0_28px_64px_-20px_rgba(19,58,39,0.5)]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-[#DCEBE2]">
                  <Network className="h-6 w-6" />
                </span>
                <span className="mt-3 text-[11px] font-bold text-[#DCEBE2]">هسته مرکزی اکوسیستم</span>
                <p className="mt-1 text-[21px] font-extrabold leading-tight">هلدینگ طبیعت</p>
                <span className="tabiat-wordmark mt-1 text-[10px] font-semibold text-white/75">
                  TABIAT LAB CVC
                </span>
                <div className="mt-3 flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[10.5px] font-semibold text-[#DCEBE2]">
                  <span>+۵۰ شعبه</span>
                  <span>·</span>
                  <span>+۲۵۰ ناوگان</span>
                </div>
              </div>
            </div>

            <div className="col-span-4 space-y-6">
              {renderCard(topLeft)}
              {renderCard(bottomLeft)}
            </div>
          </div>

          {/* Row 3: Bottom Center Node */}
          <div className="mx-auto w-full max-w-[380px]">{renderCard(bottomNode)}</div>
        </div>
      </div>

      {/* MOBILE / TABLET RESPONSIVE ORBITAL VIEW */}
      <div className="space-y-4 lg:hidden">
        <div className="mx-auto flex max-w-[300px] flex-col items-center rounded-[28px] border-4 border-[#DCEBE2] bg-gradient-to-br from-[#133A27] via-[#1B5436] to-[#123322] p-5 text-center text-white shadow-lg">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-[#DCEBE2]">
            <Network className="h-5 w-5" />
          </span>
          <p className="mt-2.5 text-[18px] font-extrabold">هسته اکوسیستم هلدینگ طبیعت</p>
          <span className="tabiat-wordmark mt-0.5 text-[10px] text-white/75">TABIAT LAB CVC</span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {RADIAL_NODES.map((node) => renderCard(node, true))}
        </div>
      </div>

      {/* LIVE SELECTED NODE DETAIL FOOTER BAR */}
      <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-[#133A27]/12 bg-white/95 p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-start gap-3.5">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#133A27] text-white">
            <NodeIcon kind={activeNode.icon} className="h-5 w-5" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[16.5px] font-extrabold text-[#133A27]">{activeNode.title}</h3>
              <span className="rounded-full bg-[#DCEBE2] px-2.5 py-0.5 text-[11px] font-bold text-[#1F6B43]">
                {activeNode.pilotHighlight}
              </span>
            </div>
            <p className="mt-1 text-[13.5px] leading-6 text-[#4A5E53]">{activeNode.summary}</p>
          </div>
        </div>

        <Link
          href={activeNode.href}
          className="btn-primary-green inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold"
        >
          <span>{activeNode.ctaLabel}</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
