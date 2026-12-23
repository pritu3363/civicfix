import Link from "next/link";
import Banner from "@/components/Banner";
export const metadata = { title: "User guide — CivicFix" };
const STEPS = [
  ["Sign in", "Use your Google account, or enter a name to try the demo."],
  ["Describe it", "Give a short heading, pick the closest type and name a nearby landmark."],
  ["Show it", "A clear daytime photo helps. Avoid faces and vehicle number plates."],
  ["Pin it", "Tap the map, or let your device share its position."],
  ["Spread the word", "Copy the page link into your society or street group."],
  ["Check back", "Comments and stage changes appear on the same page."],
];
export default function Guide() {
  return (
    <>
      <Banner photo="avenue" title="User guide" text="From your first sign-in to a solved case." />
      <div className="grid">
        {STEPS.map(([t, d], n) => <div className="glass box" key={t}><span className="icon">{n + 1}</span><h3>{t}</h3><p className="muted">{d}</p></div>)}
      </div>
      <p className="center"><Link className="btn" href="/report">Try it now</Link></p>
    </>
  );
}
