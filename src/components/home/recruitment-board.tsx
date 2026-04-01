import { recruitmentPosts } from "@/lib/mock-data";
import { ProjectCard } from "@/components/projects/project-card";

export function RecruitmentBoard() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-[#80f0d1]">Open Roles</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">팀원 모집 카드</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-white/58">
          세종대 학생 누구나 로그인 전까지는 둘러볼 수 있고, 로그인 후 바로 지원하거나
          모집글을 올릴 수 있습니다.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {recruitmentPosts.map((post) => (
          <ProjectCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
