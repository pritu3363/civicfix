"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaCamera, FaCrosshairs, FaPaperPlane } from "react-icons/fa";
import Guard from "@/components/Guard";
import Map from "@/components/Map";
import { useStore } from "@/components/Providers";
import { CATEGORIES } from "@/lib/data";

// Shrink photos so they load fast and fit in browser storage
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 900 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = bmp.width * scale;
  c.height = bmp.height * scale;
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.75);
}

export default function Report() {
  const { add, notify } = useStore();
  const router = useRouter();
  const [f, setF] = useState({ title: "", category: "road", area: "", description: "" });
  const [image, setImage] = useState("");
  const [spot, setSpot] = useState(null);
  // Home page cards open this form with the type already chosen
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && Object.hasOwn(CATEGORIES, t)) setF((v) => ({ ...v, category: t }));
  }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const locate = () => {
    if (!navigator.geolocation) return notify("Location is not supported here.");
    navigator.geolocation.getCurrentPosition(
      (p) => setSpot({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => notify("Could not get location. Tap the map instead.")
    );
  };

  const submit = (user) => (e) => {
    e.preventDefault();
    if (!f.title.trim() || !f.area.trim()) return notify("Please add a title and area.");
    if (!spot) return notify("Please choose the place on the map.");
    const id = Date.now().toString(36);
    add({ ...f, ...spot, id, image, status: "Reported", votes: 0, comments: [], author: user.name, owner: user.email || user.name, date: new Date().toISOString().slice(0, 10) });
    notify("Report sent");
    router.push("/issues/" + id);
  };

  return (
    <Guard>
      {(u) => (
        <form className="glass panel" onSubmit={submit(u)}>
          <h1>Report a problem</h1>
          <label>Title<input value={f.title} onChange={set("title")} maxLength={80} required placeholder="Example: Broken drain cover" /></label>
          <div className="two">
            <label>Category
              <select value={f.category} onChange={set("category")}>
                {Object.entries(CATEGORIES).map(([k, c]) => <option key={k} value={k}>{c.label}</option>)}
              </select>
            </label>
            <label>Area or landmark<input value={f.area} onChange={set("area")} maxLength={80} required placeholder="Near City Hall" /></label>
          </div>
          <label>Description<textarea value={f.description} onChange={set("description")} rows={4} maxLength={600} required /></label>
          <label className="upload"><FaCamera /> {image ? "Change photo" : "Add photo (optional)"}
            <input type="file" accept="image/*" hidden onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              try { setImage(await shrink(file)); } catch { notify("That image could not be read."); }
            }} />
          </label>
          {image && <img className="preview" src={image} alt="Your photo" />}
          <div className="row between">
            <b>{spot ? "Place selected" : "Tap the map to choose the place"}</b>
            <button type="button" className="btn small ghost" onClick={locate}><FaCrosshairs /> Use my location</button>
          </div>
          <Map picked={spot} onPick={setSpot} />
          <button className="btn full"><FaPaperPlane /> Submit report</button>
        </form>
      )}
    </Guard>
  );
}
