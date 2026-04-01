import { featuredPosts } from "@/lib/mock-data";
import { ProjectCard } from "@/components/projects/project-card";

export function FeaturedPosts() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.24em] text-[#56ccf2]">Trending</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">인기 모집글</h2>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        {featuredPosts.map((post) => (
          <ProjectCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
