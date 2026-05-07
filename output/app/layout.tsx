import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Flowmint — 考える時間を、経営者に取り戻す",
  description:
    "議事録作成・資料生成・タスク振り分けをAIが自動化。中小企業の経営者・管理職の「考える時間」を取り戻す業務支援ツール。",
  keywords: "AI議事録,業務自動化,議事録作成,タスク管理,資料生成,Flowmint",
  openGraph: {
    title: "Flowmint — 考える時間を、経営者に取り戻す",
    description: "AIが議事録・資料・タスクを自動化。中小企業向け業務支援ツール。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
