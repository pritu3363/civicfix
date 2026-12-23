"use client";
import { useEffect, useRef } from "react";
import { PHOTOS } from "@/lib/photos";

export default function Photo({ name, className, eager }) {
  const p = PHOTOS[name] || PHOTOS.other;
  const ref = useRef(null);
  const fail = (el) => { if (el && !el.src.endsWith(p.fallback)) el.src = p.fallback; };
  useEffect(() => {
    const el = ref.current;
    if (el?.complete && el.naturalWidth === 0) fail(el);
  });
  return <img ref={ref} className={className} src={p.src} alt={p.alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={(e) => fail(e.currentTarget)} />;
}
