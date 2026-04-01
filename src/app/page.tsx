import { CategoryGrid } from "@/components/home/category-grid";
import { CtaBanner } from "@/components/home/cta-banner";
import { FeaturedPosts } from "@/components/home/featured-posts";
import { HeroSection } from "@/components/home/hero-section";
import { RecruitmentBoard } from "@/components/home/recruitment-board";
import { SiteShell } from "@/components/layout/site-shell";

export default function HomePage() {
  return (
    <SiteShell>
      <HeroSection />
      <CategoryGrid />
      <FeaturedPosts />
      <RecruitmentBoard />
      <CtaBanner />
    </SiteShell>
  );
}
