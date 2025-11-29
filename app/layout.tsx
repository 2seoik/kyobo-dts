import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "교보DTS DTSchool - K-디지털 트레이닝 아카데미",
  description:
    "K-디지털 트레이닝 첨단산업 디지털 선도기업 아카데미. 클라우드 엔지니어, JAVA 풀스택 개발자 양성 과정. 우수 수료생 교보DTS 채용 우대.",
  keywords: [
    "교보DTS",
    "DTSchool",
    "K-디지털",
    "클라우드",
    "풀스택",
    "JAVA",
    "개발자",
    "교육",
  ],
  authors: [{ name: "교보DTS" }],
  openGraph: {
    title: "교보DTS DTSchool - K-디지털 트레이닝 아카데미",
    description: "K-디지털 트레이닝 첨단산업 디지털 선도기업 아카데미",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        {/* Pretendard 폰트 */}
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
