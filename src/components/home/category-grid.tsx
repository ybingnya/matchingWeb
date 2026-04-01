import Link from "next/link";
import { categories } from "@/lib/mock-data";

export function CategoryGrid() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-[#ffd56f]">
            Category
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white">카테고리별 모집</h2>
        </div>
        <Link href="/projects" className="text-sm text-white/62 transition hover:text-white">
          전체 모집글 보기
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {categories.map((category) => (
          <Link
            key={category.id}
            href="/projects"
            className={`overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br ${category.accent} p-[1px]`}
          >
            <div className="flex h-full flex-col justify-between rounded-[27px] bg-[#121212] p-5">
              <div className="space-y-3">
                <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                  {category.name}
                </span>
                <p className="text-lg font-semibold text-white">{category.name}</p>
              </div>
              <p className="mt-8 text-sm leading-6 text-white/68">{category.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
