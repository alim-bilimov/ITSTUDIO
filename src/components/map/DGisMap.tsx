"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import styles from "./DGisMap.module.scss";

type Props = {
  lat: number;
  lng: number;
  zoom?: number;
};

declare global {
  interface Window {
    DG: any; // говорим TypeScript, что window.DG существует
  }
}

export default function DGisMap({ lat, lng, zoom = 14 }: Props) {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const initMap = () => {
      if (!window.DG || !mapRef.current) return;

      window.DG.then(() => {
        // проверяем, чтобы карту не создать дважды
        if ((mapRef.current as any).mapInstance) return;

        const map = window.DG.map(mapRef.current, {
          center: [lat, lng],
          zoom,
          zoomControl: true,
        });

        window.DG.marker([lat, lng]).addTo(map).bindPopup("Мы здесь");

        // сохраняем ссылку на карту в DOM, чтобы не пересоздавать
        (mapRef.current as any).mapInstance = map;
      });
    };

    initMap();
  }, [lat, lng, zoom]);

  return (
    <>
      {/* Подключаем API 2ГИС с lazy загрузкой */}
      <Script
        src="https://maps.api.2gis.ru/2.0/loader.js?pkg=full&lazy=true"
        strategy="afterInteractive"
      />
      <div ref={mapRef} className={styles.map} />
    </>
  );
}
