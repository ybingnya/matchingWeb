import { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="fixed inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(circle_at_top,_rgba(255,123,84,0.24),_transparent_40%),radial-gradient(circle_at_20%_20%,_rgba(47,128,237,0.18),_transparent_30%)]" />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
