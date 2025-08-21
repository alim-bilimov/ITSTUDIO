"use client";

import Script from "next/script";

export default function LayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Подключаем DGis скрипт только на клиенте */}
      <Script
        src="https://maps.api.2gis.ru/2.0/loader.js"
        strategy="afterInteractive"
      />
      {children}
    </>
  );
}
