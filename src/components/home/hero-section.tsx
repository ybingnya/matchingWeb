import Link from "next/link";
import { stats } from "@/lib/mock-data";

export function HeroSection() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-14 pt-10 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:pt-16">
      <div className="space-y-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
          <span className="h-2 w-2 rounded-full bg-[#ff7b54]" />
          세종대 학생만을 위한 교내 팀 매칭 서비스
        </div>

        <div className="space-y-5">
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            세종대에서 같이 만들 팀원을 가장 빠르게 찾는 방법
          </h1>
          <p className="max-w-2xl text-base leading-7 text-white/68 sm:text-lg">
            캡스톤, 공모전, 창업경진대회, 비교과, 팀플 수업까지. 필요한 역할을
            정리하고 바로 팀원 모집글을 올리면 세종대 학생들이 한눈에 보고
            지원할 수 있습니다.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-full bg-[#ffede2] px-6 py-4 text-sm font-semibold text-[#111111] transition hover:bg-white"
          >
            내가 팀원 구하기 글 올리기
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-4 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
          >
            모집글 둘러보기
          </Link>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(160deg,rgba(255,123,84,0.18),rgba(17,17,17,0.92)_45%,rgba(47,128,237,0.18))] p-6 shadow-2xl shadow-black/30">
        <div className="rounded-[28px] border border-white/10 bg-black/25 p-5 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/50">이번 주 가장 반응 좋은 모집</p>
              <p className="mt-2 text-2xl font-semibold text-white">
                AI 기반 UX 리서치 캡스톤
              </p>
            </div>
            <span className="rounded-full bg-[#ff7b54]/20 px-3 py-1 text-xs font-semibold text-[#ffcfbf]">
              저장 128
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl bg-white/[0.06] p-4">
                <p className="text-xs text-white/50">{stat.label}</p>
                <p className="mt-2 text-2xl font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[28px] border border-white/10 bg-[#151515] p-5">
            <div className="flex items-center justify-between text-sm text-white/68">
              <span>모집 포지션</span>
              <span>3/5명 모집</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              {["Frontend", "UX Research", "PM"].map((role) => (
                <span
                  key={role}
                  className="rounded-full bg-white/8 px-4 py-2 text-white/80"
                >
                  {role}
                </span>
              ))}
            </div>
            <div className="mt-5 h-2 rounded-full bg-white/10">
              <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-[#ff7b54] to-[#ffd56f]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
