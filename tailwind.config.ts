import type { Config } from "tailwindcss";

const config: Config = {
  // <html>에 "dark" 클래스가 있으면 dark: 스타일이 적용됩니다.
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};

export default config;
