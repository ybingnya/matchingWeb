import { AuthPanel } from "@/components/auth/auth-panel";
import { FormField } from "@/components/forms/form-field";
import { SiteShell } from "@/components/layout/site-shell";

export default function SignupPage() {
  return (
    <SiteShell>
      <AuthPanel
        title="세종대 학생 회원가입"
        description="전공, 학년, 관심 분야를 입력해두면 캡스톤과 공모전 모집에서 더 빠르게 팀을 찾을 수 있습니다."
        actionLabel="회원가입 완료"
        footerText="이미 계정이 있나요?"
        footerHref="/login"
        footerLinkLabel="로그인"
      >
        <FormField label="세종대 이메일" placeholder="example@sju.ac.kr" type="email" />
        <FormField label="이름" placeholder="이름을 입력하세요" />
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="학과" placeholder="소프트웨어학과" />
          <FormField label="학년" placeholder="3학년" />
        </div>
      </AuthPanel>
    </SiteShell>
  );
}
