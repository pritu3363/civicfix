"use client";
import dynamic from "next/dynamic";
export default dynamic(() => import("./MapView"), { ssr: false, loading: () => <div className="map center muted">Loading map…</div> });
