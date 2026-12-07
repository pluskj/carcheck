import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CAR_PRICES, CURRENT_YEAR, calcCarAcqTax, calcCarLoan, formatKRW, SITE_URL } from "@/lib/car";
import { CarAcqTaxCalculator, CarLoanCalculator } from "@/components/CarCalculators";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return CAR_PRICES.map((v) => ({ amount: String(v) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ amount: string }>;
}): Promise<Metadata> {
  const { amount } = await params;
  const val = Number(amount);
  if (!CAR_PRICES.includes(val as (typeof CAR_PRICES)[number])) return {};
  const label = val === 10000 ? "1억 원" : `${val.toLocaleString()}만 원`;
  return {
    title: `${CURRENT_YEAR} ${label} 자동차 취등록세 · 월 할부금 계산`,
    description: `${label} 차량 구매 시 일반 승용·하이브리드·전기차 취등록세와 60개월 월 할부금을 비교하세요.`,
    alternates: { canonical: `${SITE_URL}/price/${amount}/` },
  };
}

export default async function CarPricePage({
  params,
}: {
  params: Promise<{ amount: string }>;
}) {
  const { amount } = await params;
  const val = Number(amount);
  if (!CAR_PRICES.includes(val as (typeof CAR_PRICES)[number])) notFound();
  const label = val === 10000 ? "1억 원" : `${val.toLocaleString()}만 원`;
  const sedan = calcCarAcqTax(val * 10_000, "sedan");
  const ev = calcCarAcqTax(val * 10_000, "ev");
  const loan = calcCarLoan(val * 10_000, val * 2500, 5.2, 60);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-sky-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        자동차체크 홈
      </Link>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} {label} 자동차 취등록세 및 60개월 할부금
        </h1>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-sky-50 p-4">
            <div className="text-xs font-semibold text-sky-700">일반 승용 취등록세 합계</div>
            <div className="mt-1 text-xl font-extrabold text-sky-900">{formatKRW(sedan.totalCost)}</div>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-4">
            <div className="text-xs font-semibold text-emerald-700">전기차 감면 후 취등록세</div>
            <div className="mt-1 text-xl font-extrabold text-emerald-800">{formatKRW(ev.totalCost)}</div>
          </div>
          <div className="rounded-2xl bg-indigo-50 p-4">
            <div className="text-xs font-semibold text-indigo-700">60개월 월 할부 (선수 25%)</div>
            <div className="mt-1 text-xl font-extrabold text-indigo-900">{formatKRW(loan.monthly)}</div>
          </div>
        </div>
      </header>

      <AdSlot slotName={`car-price-${amount}`} />
      <CarAcqTaxCalculator initialPriceManwon={val} />
      <CarLoanCalculator initialPriceManwon={val} />
    </div>
  );
}
