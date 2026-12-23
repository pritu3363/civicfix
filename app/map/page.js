"use client";
import Guard from "@/components/Guard";
import Map from "@/components/Map";
import { useStore } from "@/components/Providers";

export default function MapPage() {
  const { issues } = useStore();
  return (
    <Guard>
      {() => (
        <div className="glass panel wide">
          <h1>City map</h1>
          <div className="row">
            <span className="badge reported">Reported</span>
            <span className="badge in-progress">In Progress</span>
            <span className="badge resolved">Resolved</span>
          </div>
          <Map issues={issues} />
        </div>
      )}
    </Guard>
  );
}
