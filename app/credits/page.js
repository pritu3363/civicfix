import Photo from "@/components/Photo";
import { PHOTOS } from "@/lib/photos";
export const metadata = { title: "Photo credits — CivicFix" };
export default function Credits() {
  return (
    <>
      <h1>Photo credits</h1>
      <p className="muted">Pictures come from Wikimedia Commons. Open a source link to read its author and licence. Images are resized and cropped for display.</p>
      <div className="grid">
        {Object.entries(PHOTOS).map(([k, p]) => (
          <div className="card glass" key={k}><Photo name={k} /><div className="card-body"><b>{p.alt}</b><span className="muted">By {p.by}</span><a className="btn small ghost" href={p.page} target="_blank" rel="noreferrer">Source and licence</a></div></div>
        ))}
      </div>
    </>
  );
}
