import type { Metadata } from "next";
import "./globals.css";
import './globalicons.css';
import localFont from 'next/font/local';
import ToastProvider from "@/components/common/toast";

const yekanBakh = localFont({
  src: [
    {
      path: '../public/fonts/yekan-bakh/YekanBakh-Hairline.ttf',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan-bakh/YekanBakh-Thin.ttf',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan-bakh/YekanBakh-Light.ttf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan-bakh/YekanBakh-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan-bakh/YekanBakh-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan-bakh/YekanBakh-Bold.ttf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan-bakh/YekanBakh-Heavy.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan-bakh/YekanBakh-Fat.ttf',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-yekanbakh',
});

export const metadata: Metadata = {
  title: "سرور خوارزمی",
  description: "خدمات خوارزمی برای شما",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${yekanBakh.variable} font-yekanbakh`}>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
