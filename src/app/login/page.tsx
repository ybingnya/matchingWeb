import { AuthPanel } from "@/components/auth/auth-panel";
import { FormField } from "@/components/forms/form-field";
import { SiteShell } from "@/components/layout/site-shell";

export default function LoginPage() {
  return (
    <SiteShell>
      <AuthPanel
        title="세종대 학생 로그인"
        description="세종대 이메일로 로그인하면 지원하기, 모집글 작성, 마이페이지 관리 기능을 바로 사용할 수 있습니다."
        actionLabel="이메일로 로그인"
        footerText="아직 계정이 없나요?"
        footerHref="/signup"
        footerLinkLabel="회원가입"
      >
        <FormField label="세종대 이메일" placeholder="example@sju.ac.kr" type="email" />
        <FormField label="비밀번호" placeholder="비밀번호를 입력하세요" />
      </AuthPanel>
    </SiteShell>
  );
}
