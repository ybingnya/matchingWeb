import { render, screen } from "@testing-library/react";
import LoginPage from "@/app/login/page";
import SignupPage from "@/app/signup/page";
import ProjectsPage from "@/app/projects/page";
import ProjectDetailPage from "@/app/projects/[id]/page";
import MyPage from "@/app/mypage/page";

describe("Required routes", () => {
  it("renders the login page", () => {
    render(<LoginPage />);

    expect(
      screen.getByRole("heading", { name: "세종대 학생 로그인" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "이메일로 로그인" })).toBeInTheDocument();
  });

  it("renders the signup page", () => {
    render(<SignupPage />);

    expect(
      screen.getByRole("heading", { name: "세종대 학생 회원가입" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("세종대 이메일")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "회원가입 완료" })).toBeInTheDocument();
  });

  it("renders the projects list page", () => {
    render(<ProjectsPage />);

    expect(screen.getByRole("heading", { name: "전체 모집글" })).toBeInTheDocument();
    expect(screen.getByText("필터")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "지원하기" }).length).toBeGreaterThan(0);
  });

  it("renders the project detail page", async () => {
    const page = await ProjectDetailPage({ params: Promise.resolve({ id: "capstone-ai-ux" }) });
    render(page);

    expect(
      screen.getByRole("heading", { name: "AI 기반 UX 리서치 캡스톤 팀원 모집" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "지원하기" })).toBeInTheDocument();
  });

  it("renders the mypage overview", () => {
    render(<MyPage />);

    expect(screen.getByRole("heading", { name: "마이페이지" })).toBeInTheDocument();
    expect(screen.getByText("내가 올린 모집글")).toBeInTheDocument();
    expect(screen.getByText("지원 현황")).toBeInTheDocument();
  });
});
