import type { Metadata } from "next";
import Link from "next/link";
import { CarFront } from "lucide-react";
import { SITE_URL, CURRENT_YEAR } from "@/lib/car";
import { FamilyBar } from "@/components/FamilyBar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `자동차체크 — ${CURRENT_YEAR} 자동차 취등록세 · 할부/장기렌트 · 자동차세 계산기`,
    template: "%s | 자동차체크",
  },
  description: `신차·중고차·전기차·하이브리드 ${CURRENT_YEAR} 취등록세, 월 할부금, 연간 자동차세와 유지비를 로그인 없이 10초 만에 계산하세요.`,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "자동차체크",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "자동차체크" }],
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ||
      "2XiZVIMaTlvqy2yl8ekmTR9_Ja0qOdhzS90-oYXXeqA",
    other: {
      "naver-site-verification":
        process.env.NEXT_PUBLIC_NAVER_VERIFICATION ||
        "ab3e3d1a6687bc693a1d9f1bdf4ac69ab09d5bd6",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const adsenseId =
    process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-5710532873615835";

  return (
    <html lang="ko">
      <head>
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-white shadow-xs">
                <CarFront className="h-5 w-5" />
              </span>
              <span className="text-lg">자동차체크</span>
              <span className="hidden rounded-full bg-sky-50 px-2 py-0.5 text-xs font-semibold text-sky-700 sm:inline-block">
                {CURRENT_YEAR}
              </span>
            </Link>

            <nav className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Link href="/price/3000/" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-sky-700">
                취등록세
              </Link>
              <Link href="/#car-loan" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-sky-700">
                할부 계산기
              </Link>
              <Link href="/model/sorento-hev/" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-sky-700">
                인기 차종
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <FamilyBar current="car" />

        <footer className="mt-16 border-t border-slate-200 bg-white py-10 text-sm text-slate-500">
          <div className="mx-auto max-w-5xl px-4 space-y-4">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <CarFront className="h-4 w-4 text-sky-600" />
                <span>자동차체크 (CarCheck)</span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs">
                <Link href="/price/4000/" className="hover:text-slate-900">4천만 원 취등록세</Link>
                <Link href="/model/sorento-hev/" className="hover:text-slate-900">쏘렌토 하이브리드</Link>
                <Link href="/about/" className="hover:text-slate-900">서비스 소개</Link>
                <Link href="/privacy/" className="hover:text-slate-900">개인정보처리방침</Link>
                <Link href="/sitemap.xml" className="hover:text-slate-900">사이트맵</Link>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              본 서비스는 지방세법 자동차 취득세·자동차세 요율을 기준으로 참고용 계산 결과를
              제공합니다. 지역별 공채 매입률과 친환경차 감면 한도는 출고 시점 지자체 공고를 확인하세요.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
