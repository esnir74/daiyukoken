import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "大優幸建株式会社 | 高槻市の水回り・内装リフォーム",
  description:
    "高槻市・摂津北部を中心に、水回りリフォーム・内装リフォーム・大工工事を手がける大優幸建株式会社。確かな技術と誠実な施工で、長く心地よく暮らせる空間をご提案します。",
  keywords: "高槻市 リフォーム,高槻 内装リフォーム,高槻市 水回りリフォーム,大工工事",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
