import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  POPULAR_CARS,
  CURRENT_YEAR,
  calcCarAcqTax,
  calcCarLoan,
  calcAnnualCarTax,
  formatKRW,
  SITE_URL,
} from "@/lib/car";
import { CarAcqTaxCalculator, CarLoanCalculator, AnnualCarCostCalculator } from "@/components/CarCalculators";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return POPULAR_CARS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = POPULAR_CARS.find((c) => c.slug === slug);
  if (!car) return {};
  return {
    title: `${CURRENT_YEAR} ${car.name} 취등록세 · 월 할부금 · 연간 자동차세`,
    description: `${car.brand} ${car.name} (기준가 ${car.priceManwon.toLocaleString()}만 원)의 취등록세, 60개월 월 할부금, 연간 자동차세를 확인하세요.`,
    alternates: { canonical: `${SITE_URL}/model/${slug}/` },
  };
}

export default async function CarModelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = POPULAR_CARS.find((c) => c.slug === slug);
  if (!car) notFound();

  const tax = calcCarAcqTax(car.priceManwon * 10_000, car.type);
  const loan = calcCarLoan(car.priceManwon * 10_000, car.priceManwon * 2500, 5.2, 60);
  const annualTax = calcAnnualCarTax(car.cc, car.type === "ev");

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-sky-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        자동차체크 홈
      </Link>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
          {car.brand} · {car.typeLabel}
        </span>
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {CURRENT_YEAR} {car.name} 취등록세 · 할부 · 유지비
        </h1>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-sky-50 p-4">
            <div className="text-xs font-semibold text-sky-700">예상 취등록 비용</div>
            <div className="mt-1 text-xl font-extrabold text-sky-900">{formatKRW(tax.totalCost)}</div>
          </div>
          <div className="rounded-2xl bg-indigo-50 p-4">
            <div className="text-xs font-semibold text-indigo-700">60개월 월 할부금</div>
            <div className="mt-1 text-xl font-extrabold text-indigo-900">{formatKRW(loan.monthly)}</div>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-4">
            <div className="text-xs font-semibold text-emerald-700">연간 자동차세</div>
            <div className="mt-1 text-xl font-extrabold text-emerald-800">{formatKRW(annualTax)}</div>
          </div>
        </div>
      </header>

      <AdSlot slotName={`car-model-${slug}`} />
      <CarAcqTaxCalculator initialPriceManwon={car.priceManwon} initialType={car.type} />
      <CarLoanCalculator initialPriceManwon={car.priceManwon} />
      <AnnualCarCostCalculator initialCc={car.cc} initialIsEv={car.type === "ev"} />
    </div>
  );
}
