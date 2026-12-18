"use client"; // 버튼 클릭을 처리하므로 브라우저에서 실행되는 컴포넌트입니다.

export default function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // 저장이 막힌 브라우저에서도 화면 전환은 동작합니다.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="다크모드 전환"
      className="absolute right-4 top-4 rounded-full border border-zinc-200 bg-white p-2 text-lg leading-none dark:border-zinc-800 dark:bg-zinc-900"
    >
      <span className="dark:hidden">🌙</span>
      <span className="hidden dark:inline">☀️</span>
    </button>
  );
}
