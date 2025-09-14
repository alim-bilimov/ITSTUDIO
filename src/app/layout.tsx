import type { Metadata, Viewport } from "next";
import "./globals.scss";
import LayoutClient from "./layout.client";
import Layout from "@/components/layout/LayoutPage";
import { Inter } from "next/font/google";

export const metadata: Metadata = {
  title: "AityCraft Studio",
  description:
    "AityCraft Studio помогает бизнесу расти: разработка сайтов, дизайн, автоматизация и IT-поддержка в Кыргызстане и по всему миру.",
  icons: {
    icon: "/favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <LayoutClient>
          <Layout>{children}</Layout>
        </LayoutClient>
      </body>
    </html>
  );
}
