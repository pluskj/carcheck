export const CURRENT_YEAR = new Date(
  Date.now() + 9 * 60 * 60 * 1000
).getUTCFullYear();

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://car.mpluskj.com"
).replace(/\/$/, "");

export type CarType = "sedan" | "compact" | "hybrid" | "ev";

export const CAR_PRICES = [
  1000, 1200, 1500, 1800, 2000, 2200, 2500, 2800, 3000, 3200, 3500, 3800,
  4000, 4200, 4500, 5000, 5500, 6000, 6500, 7000, 8000, 9000, 10000, 12000,
] as const;

export interface PopularCar {
  slug: string;
  brand: string;
  name: string;
  priceManwon: number;
  type: CarType;
  typeLabel: string;
  cc: number;
  efficiencyKmL: number;
}

export const POPULAR_CARS: PopularCar[] = [
  { slug: "avante", brand: "현대", name: "아반떼 가솔린 1.6", priceManwon: 2400, type: "sedan", typeLabel: "승용", cc: 1598, efficiencyKmL: 15.0 },
  { slug: "sorento-hev", brand: "기아", name: "쏘렌토 하이브리드", priceManwon: 4200, type: "hybrid", typeLabel: "하이브리드", cc: 1598, efficiencyKmL: 15.7 },
  { slug: "santafe-hev", brand: "현대", name: "싼타페 하이브리드", priceManwon: 4100, type: "hybrid", typeLabel: "하이브리드", cc: 1598, efficiencyKmL: 15.5 },
  { slug: "grandeur", brand: "현대", name: "그랜저 2.5 가솔린", priceManwon: 4300, type: "sedan", typeLabel: "승용", cc: 2497, efficiencyKmL: 11.7 },
  { slug: "carnival", brand: "기아", name: "카니발 하이브리드", priceManwon: 4500, type: "hybrid", typeLabel: "하이브리드", cc: 1598, efficiencyKmL: 14.0 },
  { slug: "sportage", brand: "기아", name: "스포티지 1.6 터보", priceManwon: 3200, type: "sedan", typeLabel: "승용", cc: 1598, efficiencyKmL: 12.5 },
  { slug: "tucson-hev", brand: "현대", name: "투싼 하이브리드", priceManwon: 3700, type: "hybrid", typeLabel: "하이브리드", cc: 1598, efficiencyKmL: 16.2 },
  { slug: "k5-hev", brand: "기아", name: "기아 K5 하이브리드", priceManwon: 3500, type: "hybrid", typeLabel: "하이브리드", cc: 1999, efficiencyKmL: 19.8 },
  { slug: "sonata-hev", brand: "현대", name: "쏘나타 디 엣지 하이브리드", priceManwon: 3500, type: "hybrid", typeLabel: "하이브리드", cc: 1999, efficiencyKmL: 19.4 },
  { slug: "ev3", brand: "기아", name: "기아 EV3 (전기차)", priceManwon: 4200, type: "ev", typeLabel: "전기차", cc: 0, efficiencyKmL: 5.4 },
  { slug: "ioniq5", brand: "현대", name: "현대 아이오닉 5 (전기차)", priceManwon: 5400, type: "ev", typeLabel: "전기차", cc: 0, efficiencyKmL: 5.2 },
  { slug: "model-y", brand: "테슬라", name: "테슬라 모델Y RWD", priceManwon: 5300, type: "ev", typeLabel: "전기차", cc: 0, efficiencyKmL: 5.1 },
  { slug: "g80", brand: "제네시스", name: "제네시스 G80 2.5T", priceManwon: 6200, type: "sedan", typeLabel: "승용", cc: 2497, efficiencyKmL: 10.6 },
  { slug: "gv80", brand: "제네시스", name: "제네시스 GV80 2.5T", priceManwon: 7500, type: "sedan", typeLabel: "승용", cc: 2497, efficiencyKmL: 9.3 },
  { slug: "palisade", brand: "현대", name: "현대 팰리세이드 2.5T", priceManwon: 4800, type: "sedan", typeLabel: "승용", cc: 2497, efficiencyKmL: 9.7 },
  { slug: "casper", brand: "현대", name: "캐스퍼 1.0 (경차)", priceManwon: 1700, type: "compact", typeLabel: "경차", cc: 998, efficiencyKmL: 14.3 },
  { slug: "ray", brand: "기아", name: "기아 레이 1.0 (경차)", priceManwon: 1600, type: "compact", typeLabel: "경차", cc: 998, efficiencyKmL: 12.7 },
  { slug: "morning", brand: "기아", name: "기아 모닝 1.0 (경차)", priceManwon: 1500, type: "compact", typeLabel: "경차", cc: 998, efficiencyKmL: 15.1 },
];

/**
 * 자동차 취등록세 + 공채 할인 비용 계산 (차량가액은 부가세 포함 기준 -> 공급가액 환산 적용)
 */
export function calcCarAcqTax(priceWon: number, type: CarType) {
  const supplyPrice = Math.round(priceWon / 1.1);
  let ratePct = 7;
  let discount = 0;

  if (type === "compact") {
    ratePct = 4;
    discount = Math.min(Math.round(supplyPrice * 0.04), 750_000);
  } else if (type === "ev") {
    ratePct = 7;
    discount = 1_400_000;
  } else if (type === "hybrid") {
    ratePct = 7;
    discount = 400_000;
  }

  const rawTax = Math.round(supplyPrice * (ratePct / 100));
  const acqTax = Math.max(0, rawTax - discount);
  const bondDiscount = type === "compact" ? 0 : Math.round(supplyPrice * 0.008); // 공채 즉시매도 할인 근사치
  const plateFee = 50_000;

  return {
    supplyPrice,
    ratePct,
    discount,
    acqTax,
    bondDiscount,
    totalCost: acqTax + bondDiscount + plateFee,
  };
}

export function calcCarLoan(
  priceWon: number,
  downPaymentWon: number,
  annualRatePct: number,
  months: number
) {
  const principal = Math.max(0, priceWon - downPaymentWon);
  const r = annualRatePct / 100 / 12;
  if (principal === 0) return { principal: 0, monthly: 0, totalInterest: 0 };
  if (r === 0) return { principal, monthly: Math.round(principal / months), totalInterest: 0 };
  const factor = Math.pow(1 + r, months);
  const monthly = Math.round((principal * r * factor) / (factor - 1));
  return { principal, monthly, totalInterest: monthly * months - principal };
}

export function calcAnnualCarTax(cc: number, isEv: boolean): number {
  if (isEv) return 130_000; // 전기차 고정 연 13만 원 (지방교육세 포함)
  let perCc = 200;
  if (cc <= 1000) perCc = 80;
  else if (cc <= 1600) perCc = 140;
  return Math.round(cc * perCc * 1.3); // 지방교육세 30% 포함
}

export function formatKRW(amount: number): string {
  return `${Math.round(amount).toLocaleString("ko-KR")}원`;
}
