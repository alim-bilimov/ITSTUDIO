"use client";

import { useEffect, useRef } from "react";
import styles from "./DGisMap.module.scss";

type Props = {
  lat: number;
  lng: number;
  zoom?: number;
};

declare global {
  interface Window {
    DG: any;
  }
}

export default function DGisMap({ lat, lng, zoom = 14 }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;

    const initMap = () => {
      if (!containerRef.current || !window.DG) return;

      window.DG.then(() => {
        if (cancelled || !containerRef.current) return;

        // Если карта уже создана — просто обновим центр и маркер
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([lat, lng], zoom);

          if (markerRef.current) {
            markerRef.current.setLatLng([lat, lng]);
          } else {
            markerRef.current = window.DG.marker([lat, lng])
              .addTo(mapInstanceRef.current)
              .bindPopup("Мы здесь");
          }
          return;
        }

        // Создаём карту первый раз
        const map = window.DG.map(containerRef.current, {
          center: [lat, lng],
          zoom,
          zoomControl: true,
        });

        markerRef.current = window.DG.marker([lat, lng])
          .addTo(map)
          .bindPopup("Мы здесь");

        mapInstanceRef.current = map;

        // пересчитать размер
        setTimeout(() => map.invalidateSize(), 0);
      });
    };

    initMap();

    // resize observer для адаптива
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && containerRef.current) {
      ro = new ResizeObserver(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      });
      ro.observe(containerRef.current);
    }

    return () => {
      cancelled = true;
      if (ro) ro.disconnect();
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      markerRef.current = null;
    };
  }, [lat, lng, zoom]);

  return <div ref={containerRef} className={styles.map} />;
}
