import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "받침 동화나라",
  description: "초등 1학년이 받침 있는 한글을 쉽고 재미있게 배우는 동화책 게임",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "받침 동화나라",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#fff7e9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <div className="mx-auto flex min-h-screen w-full max-w-[560px] flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
