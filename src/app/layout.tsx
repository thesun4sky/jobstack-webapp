import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobStack — AI 취업 코칭",
  description: "4년간 60건+ 자소서 첨삭 경험을 AI로. 전문 취업 튜터에게 1:1 코칭 받는 경험.",
  keywords: "자소서, 이력서, 취업, 면접, AI 코칭, 취업 준비",
  openGraph: {
    title: "JobStack — AI 취업 코칭",
    description: "취업 준비, 혼자 하지 마세요.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="ko">
        <body className="antialiased">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
