import type { Metadata } from "next";
import { Inter, Lexend, JetBrains_Mono } from "next/font/google";
import "./globals.css";
const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
});
const lexend = Lexend({
  subsets: ["latin", "vietnamese"],
  variable: "--font-lexend",
});
const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbmono",
});
export const metadata: Metadata = {
  title: "Các phương pháp chuyển đổi hệ thống cũ sang mới | Nhóm 7",
  description: "Slide thuyết trình tiểu luận Tin học - Nhóm 7, chủ đề 14.",
};
const themeScript = `try{if(localStorage.getItem('deck-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${inter.variable} ${lexend.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="h-full">{children}</body>
    </html>
  );
}
