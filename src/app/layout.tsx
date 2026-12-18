import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "링크나무",
  description: "내 모든 링크를 한 페이지에",
};

// 화면이 그려지기 전에 테마를 정해서, 새로고침할 때 흰 화면이 번쩍이지 않게 합니다.
const themeScript = `
try {
  var saved = localStorage.getItem("theme");
  var dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  if (dark) document.documentElement.classList.add("dark");
} catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-gradient-to-b from-white to-red-800 bg-no-repeat text-zinc-900 antialiased dark:from-black dark:to-red-900 dark:text-zinc-100">
        {children}
      </body>
    </html>
  );
}
