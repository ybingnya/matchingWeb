import Link from "next/link";
import { RecruitmentCard } from "@/lib/mock-data";
import { StatusBadge } from "@/components/ui/status-badge";

type ProjectCardProps = {
  post: RecruitmentCard;
};

export function ProjectCard({ post }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-[28px] border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-[#ffd56f]">{post.category}</p>
            <h3 className="mt-2 text-xl font-semibold text-white">{post.title}</h3>
          </div>
          <StatusBadge label={post.badge} />
        </div>

        <p className="text-sm leading-6 text-white/72">{post.summary}</p>

        <div className="flex flex-wrap gap-2">
          {post.roles.map((role) => (
            <span
              key={role}
              className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/72"
            >
              {role}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm text-white/60">
          <div className="rounded-2xl bg-black/20 p-3">
            <p className="text-xs text-white/45">모집 현황</p>
            <p className="mt-1 text-white">{post.members}</p>
          </div>
          <div className="rounded-2xl bg-black/20 p-3">
            <p className="text-xs text-white/45">마감일</p>
            <p className="mt-1 text-white">{post.deadline}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 text-sm">
          <div>
            <p className="text-white/50">{post.author}</p>
            <p className="mt-1 text-white/70">{post.popularity}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/projects/${post.id}`}
              className="rounded-full border border-white/15 px-4 py-2 text-white/80 transition hover:border-white/30 hover:text-white"
            >
              상세보기
            </Link>
            <Link
              href="/login"
              className="rounded-full bg-[#ffe7d3] px-4 py-2 font-semibold text-[#111111] transition hover:bg-white"
            >
              지원하기
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
