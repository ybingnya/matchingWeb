import { ReactNode } from "react";
import Link from "next/link";

type AuthPanelProps = {
  title: string;
  description: string;
  actionLabel: string;
  footerText: string;
  footerHref: string;
  footerLinkLabel: string;
  children: ReactNode;
};

export function AuthPanel({
  title,
  description,
  actionLabel,
  footerText,
  footerHref,
  footerLinkLabel,
  children,
}: AuthPanelProps) {
  return (
    <div className="mx-auto grid min-h-[calc(100vh-81px)] w-full max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <section className="rounded-[36px] border border-white/10 bg-white/[0.04] p-8">
        <p className="text-sm uppercase tracking-[0.24em] text-[#ffd56f]">Auth</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">{title}</h1>
        <p className="mt-4 max-w-lg text-sm leading-7 text-white/65">{description}</p>

        <div className="mt-10 space-y-4">{children}</div>

        <button className="mt-6 w-full rounded-full bg-[#ffede2] px-5 py-4 text-sm font-semibold text-[#111111] transition hover:bg-white">
          {actionLabel}
        </button>

        <p className="mt-5 text-center text-sm text-white/55">
          {footerText}{" "}
          <Link href={footerHref} className="text-white underline underline-offset-4">
            {footerLinkLabel}
          </Link>
        </p>
      </section>

      <section className="overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,123,84,0.18),rgba(17,17,17,0.94)_35%,rgba(86,204,242,0.16))] p-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["교내 활동 중심", "캡스톤부터 팀플 수업까지 카테고리별 탐색"],
            ["빠른 매칭", "모집글을 올리고 바로 지원자 반응 확인"],
            ["학생 전용", "세종대 이메일 기반으로 신뢰도 높은 커뮤니티 구성"],
          ].map(([label, copy]) => (
            <div key={label} className="rounded-[28px] bg-white/[0.06] p-5">
              <p className="text-sm font-semibold text-white">{label}</p>
              <p className="mt-3 text-sm leading-6 text-white/62">{copy}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
