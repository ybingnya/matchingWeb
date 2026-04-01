import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
      <div className="overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(120deg,#ffe7d3,#ffd56f_35%,#111111_85%)] p-[1px]">
        <div className="flex flex-col gap-6 rounded-[35px] bg-[#121212] px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[#ffd56f]">Start Now</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              로그인하고 바로 지원해보세요
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/68">
              세종대 이메일로 가입하면 지원 내역, 내가 올린 모집글, 저장한 공고를 한
              곳에서 관리할 수 있습니다.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-full bg-[#ffede2] px-5 py-3 text-sm font-semibold text-[#111111] transition hover:bg-white"
            >
              회원가입
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
            >
              로그인
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
