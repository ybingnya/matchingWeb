import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { StatusBadge } from "@/components/ui/status-badge";
import { recruitmentPosts } from "@/lib/mock-data";

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const post = recruitmentPosts.find((item) => item.id === id);

  if (!post) {
    notFound();
  }

  return (
    <SiteShell>
      <section className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="rounded-[36px] border border-white/10 bg-white/[0.04] p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-[#ffd56f]">{post.category}</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">{post.title}</h1>
            </div>
            <StatusBadge label={post.badge} />
          </div>

          <p className="mt-6 text-base leading-8 text-white/72">{post.summary}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[28px] bg-black/20 p-5">
              <p className="text-sm text-white/45">모집 현황</p>
              <p className="mt-2 text-xl text-white">{post.members}</p>
            </div>
            <div className="rounded-[28px] bg-black/20 p-5">
              <p className="text-sm text-white/45">마감일</p>
              <p className="mt-2 text-xl text-white">{post.deadline}</p>
            </div>
            <div className="rounded-[28px] bg-black/20 p-5">
              <p className="text-sm text-white/45">반응</p>
              <p className="mt-2 text-xl text-white">{post.popularity}</p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-semibold text-white">필요 역할</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {post.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </article>

        <aside className="space-y-6">
          <div className="rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,123,84,0.18),rgba(17,17,17,0.95))] p-8">
            <p className="text-sm text-white/55">작성자</p>
            <p className="mt-2 text-2xl font-semibold text-white">{post.author}</p>
            <p className="mt-4 text-sm leading-6 text-white/65">
              목표가 분명하고 빠르게 실행할 수 있는 팀원을 찾고 있습니다. 기본적인
              책임감과 협업 태도를 중요하게 봅니다.
            </p>
            <Link
              href="/login"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#ffede2] px-5 py-4 text-sm font-semibold text-[#111111] transition hover:bg-white"
            >
              지원하기
            </Link>
          </div>

          <div className="rounded-[36px] border border-white/10 bg-white/[0.04] p-8">
            <h2 className="text-2xl font-semibold text-white">지원 전 확인</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
              <li>세종대 이메일 기반 로그인 후 지원 가능합니다.</li>
              <li>간단한 자기소개와 역할 경험을 함께 보내는 것을 권장합니다.</li>
              <li>마감 이후에는 더 이상 신규 지원을 받을 수 없습니다.</li>
            </ul>
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}
