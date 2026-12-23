"use client";
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const COLORS = { Reported: "#a4483a", "In Progress": "#b7791f", Resolved: "#3f6b3a" };

export default function MapView({ issues = [], picked, onPick }) {
  const el = useRef(null);
  const map = useRef(null);
  const layer = useRef(null);
  const pickRef = useRef(onPick);
  pickRef.current = onPick;

  useEffect(() => {
    map.current = L.map(el.current).setView([23.0225, 72.5714], 13);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors", maxZoom: 19,
    }).addTo(map.current);
    layer.current = L.layerGroup().addTo(map.current);
    map.current.on("click", (e) => pickRef.current?.({ lat: e.latlng.lat, lng: e.latlng.lng }));
    return () => map.current.remove();
  }, []);

  useEffect(() => {
    layer.current.clearLayers();
    const dot = (p, color) => L.circleMarker([p.lat, p.lng], { radius: 10, color: "#fff", weight: 3, fillColor: color, fillOpacity: 1 });
    issues.forEach((i) => {
      const box = document.createElement("div");
      const a = document.createElement("a");
      a.href = "/issues/" + i.id;
      a.textContent = i.title;
      box.append(a, document.createElement("br"), i.status);
      dot(i, COLORS[i.status]).bindPopup(box).addTo(layer.current);
    });
    if (picked) { dot(picked, "#6b4226").addTo(layer.current); map.current.panTo([picked.lat, picked.lng]); }
  }, [issues, picked]);

  return <div ref={el} className="map" />;
}
