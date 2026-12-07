import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/car";

export const metadata: Metadata = {
  title: "서비스 소개",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-sky-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        홈으로 돌아가기
      </Link>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-slate-700">
        <h1 className="text-2xl font-extrabold text-slate-900">자동차체크(CarCheck) 소개</h1>
        <p>
          자동차체크는 {CURRENT_YEAR}년 기준 신차·중고차·하이브리드·전기차 취등록세, 월 할부금,
          배기량별 자동차세와 1월 연납 할인액을 누구나 로그인 없이 즉시 계산할 수 있는 무료 자동차
          금융·세무 유틸리티입니다.
        </p>
      </div>
    </article>
  );
}
