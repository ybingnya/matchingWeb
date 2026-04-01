import { ProjectCard } from "@/components/projects/project-card";
import { SiteShell } from "@/components/layout/site-shell";
import { categories, recruitmentPosts } from "@/lib/mock-data";

export default function ProjectsPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[#ffd56f]">Explore</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">전체 모집글</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">
              로그인 전에도 프로젝트를 둘러볼 수 있고, 지원과 모집글 작성은 로그인 후
              진행됩니다.
            </p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-4 text-sm text-white/72">
            <p className="font-semibold text-white">필터</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className="rounded-full border border-white/10 px-3 py-2 transition hover:border-white/30"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {recruitmentPosts.map((post) => (
            <ProjectCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
