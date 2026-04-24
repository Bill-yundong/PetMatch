import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Providers } from "@/components/providers/AuthProvider";

export const metadata: Metadata = {
  title: "PetMatch - 流浪动物领养与公益众筹平台",
  description: "为流浪动物提供领养服务，支持公益众筹，让每一个生命都被温柔以待",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col bg-gray-50 font-sans">
        <Providers>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
