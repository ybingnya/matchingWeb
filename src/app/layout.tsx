import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sejong Team Match",
  description: "세종대학교 학생용 교내 팀 매칭 웹사이트",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
