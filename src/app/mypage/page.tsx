import { SiteShell } from "@/components/layout/site-shell";
import { ProjectCard } from "@/components/projects/project-card";
import { myPageSections } from "@/lib/mock-data";

export default function MyPage() {
  const { profile, myPosts, applications } = myPageSections;

  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="rounded-[36px] border border-white/10 bg-white/[0.04] p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-[#ffd56f]">My</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">마이페이지</h1>
            <p className="mt-5 text-lg text-white">{profile.name}</p>
            <p className="mt-1 text-sm text-white/60">{profile.major}</p>
            <p className="mt-6 text-sm leading-7 text-white/68">{profile.intro}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-xs text-white/78"
                >
                  {skill}
                </span>
              ))}
            </div>
          </aside>

          <div className="space-y-8">
            <section>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-white">내가 올린 모집글</h2>
                <p className="text-sm text-white/50">{myPosts.length}개 진행 중</p>
              </div>
              <div className="grid gap-5 xl:grid-cols-2">
                {myPosts.map((post) => (
                  <ProjectCard key={post.id} post={post} />
                ))}
              </div>
            </section>

            <section>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-white">지원 현황</h2>
                <p className="text-sm text-white/50">{applications.length}건 확인 필요</p>
              </div>
              <div className="grid gap-5 xl:grid-cols-2">
                {applications.map((post) => (
                  <ProjectCard key={post.id} post={post} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
