import Link from "next/link";

const navItems = [
  { href: "/", label: "홈" },
  { href: "/projects", label: "모집글" },
  { href: "/mypage", label: "마이페이지" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111111]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff7b54] to-[#ffd56f] text-sm font-bold text-[#111111]">
            SJ
          </span>
          <div>
            <p className="font-heading text-lg font-semibold text-white">
              Sejong Team Match
            </p>
            <p className="text-xs text-white/55">세종대 학생용 팀 매칭</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-white/72 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-white/30 hover:text-white sm:inline-flex"
          >
            로그인
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#111111] transition hover:bg-[#ffe7d3]"
          >
            회원가입
          </Link>
        </div>
      </div>
    </header>
  );
}
