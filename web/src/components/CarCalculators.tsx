"use client";

import { useMemo, useState } from "react";
import { Calculator, CreditCard, Fuel } from "lucide-react";
import {
  CarType,
  calcCarAcqTax,
  calcCarLoan,
  calcAnnualCarTax,
  formatKRW,
  CURRENT_YEAR,
} from "@/lib/car";

export function CarAcqTaxCalculator({
  initialPriceManwon = 4000,
  initialType = "sedan",
}: {
  initialPriceManwon?: number;
  initialType?: CarType;
}) {
  const [priceManwon, setPriceManwon] = useState(initialPriceManwon);
  const [carType, setCarType] = useState<CarType>(initialType);

  const r = useMemo(
    () => calcCarAcqTax(priceManwon * 10_000, carType),
    [priceManwon, carType]
  );

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
        <Calculator className="h-3.5 w-3.5" />
        {CURRENT_YEAR} 자동차 취등록세 계산기
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">
        차량가액별 취득세 · 공채 할인 총 초기비용
      </h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-600">차량 가격 (부가세 포함, 만 원)</label>
          <input
            type="number"
            min={300}
            step={100}
            value={priceManwon}
            onChange={(e) => setPriceManwon(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[2500, 3500, 4500, 6000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setPriceManwon(v)}
                className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-sky-50 hover:text-sky-700"
              >
                {v.toLocaleString()}만
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600">차종 선택 (감면 혜택 자동 반영)</label>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            {(
              [
                ["sedan", "일반 승용 (7%)"],
                ["hybrid", "하이브리드 (감면)"],
                ["ev", "전기차 (최대 140만 감면)"],
                ["compact", "경차 (최대 75만 감면)"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setCarType(id)}
                className={`rounded-xl border py-2 text-xs font-bold ${
                  carType === id
                    ? "border-sky-600 bg-sky-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 rounded-2xl border border-sky-100 bg-sky-50/70 p-5 sm:grid-cols-3">
        <div>
          <div className="text-xs text-slate-500">자동차 취득세 (감면 반영)</div>
          <div className="mt-1 text-lg font-bold text-slate-900">{formatKRW(r.acqTax)}</div>
          {r.discount > 0 && (
            <div className="text-[11px] font-semibold text-emerald-700">
              친환경/경차 감면 -{formatKRW(r.discount)}
            </div>
          )}
        </div>
        <div>
          <div className="text-xs text-slate-500">예상 공채 할인 + 부대비용</div>
          <div className="mt-1 text-lg font-bold text-slate-800">{formatKRW(r.bondDiscount + 50_000)}</div>
        </div>
        <div>
          <div className="text-xs font-semibold text-sky-700">예상 총 취등록 비용</div>
          <div className="mt-1 text-2xl font-extrabold text-sky-900">{formatKRW(r.totalCost)}</div>
        </div>
      </div>
    </section>
  );
}

export function CarLoanCalculator({ initialPriceManwon = 4000 }: { initialPriceManwon?: number }) {
  const [priceManwon, setPriceManwon] = useState(initialPriceManwon);
  const [downManwon, setDownManwon] = useState(Math.round(initialPriceManwon * 0.25));
  const [rate, setRate] = useState(5.2);
  const [months, setMonths] = useState(60);

  const r = useMemo(
    () => calcCarLoan(priceManwon * 10_000, downManwon * 10_000, rate, months),
    [priceManwon, downManwon, rate, months]
  );

  return (
    <section id="car-loan" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
        <CreditCard className="h-3.5 w-3.5" />
        신차 · 중고차 월 할부금 계산기
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">선수금 · 기간별 월 납입금 시뮬레이터</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600">차량 가격 (만 원)</label>
          <input
            type="number"
            step={100}
            value={priceManwon}
            onChange={(e) => setPriceManwon(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">선수금 (만 원)</label>
          <input
            type="number"
            step={100}
            value={downManwon}
            onChange={(e) => setDownManwon(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">할부 금리 (%)</label>
          <input
            type="number"
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">할부 기간 (개월)</label>
          <select
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold"
          >
            {[12, 24, 36, 48, 60].map((m) => (
              <option key={m} value={m}>{m}개월</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-indigo-50/70 p-4 border border-indigo-100">
          <div className="text-xs font-semibold text-indigo-700">매월 할부 납입금</div>
          <div className="mt-1 text-2xl font-extrabold text-indigo-900">{formatKRW(r.monthly)}</div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="text-xs text-slate-500">할부 원금</div>
          <div className="mt-1 text-lg font-bold text-slate-900">{formatKRW(r.principal)}</div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="text-xs text-slate-500">총 할부 이자</div>
          <div className="mt-1 text-lg font-bold text-rose-600">{formatKRW(r.totalInterest)}</div>
        </div>
      </div>
    </section>
  );
}

export function AnnualCarCostCalculator({
  initialCc = 1598,
  initialIsEv = false,
}: {
  initialCc?: number;
  initialIsEv?: boolean;
}) {
  const [cc, setCc] = useState(initialCc);
  const [isEv, setIsEv] = useState(initialIsEv);
  const annualTax = calcAnnualCarTax(cc, isEv);
  const prepaidTax = Math.round(annualTax * 0.954); // 1월 연납 약 4.6% 할인

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
        <Fuel className="h-3.5 w-3.5" />
        자동차세 & 1월 연납 할인 계산기
      </span>
      <h2 className="mt-2 text-xl font-bold text-slate-900">배기량별 연간 자동차세 즉시 확인</h2>

      <div className="mt-5 flex flex-wrap items-end gap-4">
        <div className="w-56">
          <label className="block text-xs font-semibold text-slate-600">배기량 (cc)</label>
          <input
            type="number"
            disabled={isEv}
            value={cc}
            onChange={(e) => setCc(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold disabled:opacity-50"
          />
        </div>
        <label className="inline-flex items-center gap-2 pb-2.5 text-sm font-semibold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={isEv}
            onChange={(e) => setIsEv(e.target.checked)}
            className="h-4 w-4 accent-emerald-600"
          />
          전기차 (정액 연 13만 원)
        </label>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="text-xs text-slate-500">연간 자동차세 (교육세 포함)</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">{formatKRW(annualTax)}</div>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-100">
          <div className="text-xs font-semibold text-emerald-700">1월 연납 신청 시 예상 세액</div>
          <div className="mt-1 text-xl font-extrabold text-emerald-800">{formatKRW(prepaidTax)}</div>
        </div>
      </div>
    </section>
  );
}
