import Link from "next/link";
import { CAR_PRICES, POPULAR_CARS, CURRENT_YEAR, calcCarAcqTax, formatKRW } from "@/lib/car";
import {
  CarAcqTaxCalculator,
  CarLoanCalculator,
  AnnualCarCostCalculator,
} from "@/components/CarCalculators";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12 space-y-12">
      <section className="text-center space-y-4">
        <h1 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
          {CURRENT_YEAR} 자동차 취등록세 · 할부 · 자동차세,
          <br />
          <span className="text-sky-600">차량 출고 전 총비용 10초 계산</span>
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
          신차·중고차·하이브리드·전기차 감면 혜택을 반영한 취등록세, 월 할부금, 1월 연납 자동차세를
          로그인 없이 바로 계산하세요.
        </p>
      </section>

      <CarAcqTaxCalculator />
      <AdSlot slotName="car-home-mid1" />
      <CarLoanCalculator />
      <AnnualCarCostCalculator />
      <AdSlot slotName="car-home-mid2" />

      {/* Popular Cars */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">인기 차종별 취등록세 · 유지비 바로보기</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_CARS.map((c) => {
            const tax = calcCarAcqTax(c.priceManwon * 10_000, c.type);
            return (
              <Link
                key={c.slug}
                href={`/model/${c.slug}/`}
                className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-sky-300 hover:shadow-xs"
              >
                <div className="text-xs font-semibold text-sky-700">{c.brand} · {c.typeLabel}</div>
                <div className="mt-0.5 text-base font-bold text-slate-900">{c.name}</div>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
                  <span>기준가 {c.priceManwon.toLocaleString()}만</span>
                  <span className="font-bold text-slate-900">취등록 {formatKRW(tax.totalCost)}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Price Directory */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-bold text-slate-900">차량 가격대별 취등록세 · 월 할부금표</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {CAR_PRICES.map((v) => (
            <Link
              key={v}
              href={`/price/${v}/`}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
            >
              {v === 10000 ? "1억 원" : `${v.toLocaleString()}만 원`} 취등록세
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
