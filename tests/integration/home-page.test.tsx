import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("shows the core recruitment sections on the home page", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        name: "세종대에서 같이 만들 팀원을 가장 빠르게 찾는 방법",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "내가 팀원 구하기 글 올리기" }),
    ).toBeInTheDocument();
    expect(screen.getByText("카테고리별 모집")).toBeInTheDocument();
    expect(screen.getByText("인기 모집글")).toBeInTheDocument();
    expect(screen.getByText("팀원 모집 카드")).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: "지원하기" }).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText("로그인하고 바로 지원해보세요")).toBeInTheDocument();
  });

  it("shows the activity categories on the home page", () => {
    render(<HomePage />);

    expect(screen.getAllByText("캡스톤").length).toBeGreaterThan(0);
    expect(screen.getAllByText("공모전").length).toBeGreaterThan(0);
    expect(screen.getAllByText("창업경진대회").length).toBeGreaterThan(0);
    expect(screen.getAllByText("비교과").length).toBeGreaterThan(0);
    expect(screen.getAllByText("팀플 수업").length).toBeGreaterThan(0);
  });
});
