import Link from "next/link";
import { FaArrowRight, FaClock, FaUsers, FaEye, FaFolderOpen, FaPenNib, FaHandPointUp, FaRoute } from "react-icons/fa";
import Photo from "@/components/Photo";
import { CATEGORIES } from "@/lib/data";

const WHY = [
  [FaClock, "Saves time", "No office queue. Send details from your sofa in about two minutes."],
  [FaEye, "Nothing gets lost", "Each complaint keeps its own page with date, picture and location."],
  [FaUsers, "Louder together", "One voice is easy to ignore; fifty supporters are much harder."],
  [FaFolderOpen, "Useful record", "Show the history to your ward councillor or society committee."],
];
const PATH = [
  [FaPenNib, "Write it down", "Choose a type, attach a snapshot and mark the spot."],
  [FaHandPointUp, "Gather support", "Share the link so people nearby can back it."],
  [FaRoute, "Watch progress", "A three-step tracker shows where things stand."],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Photo name="hero" eager />
        <div className="hero-text">
          <span className="pill">Citizen reporting platform</span>
          <h1>A cleaner, safer neighbourhood starts with you</h1>
          <p>CivicFix turns everyday complaints into clear, trackable records that everyone can see and support.</p>
          <div className="row">
            <Link className="btn" href="/report">File a complaint <FaArrowRight /></Link>
            <Link className="btn ghost" href="/how-it-works">Read the guide</Link>
          </div>
        </div>
      </section>

      <section className="split">
        <div>
          <h2>Why people need this</h2>
          <p>A damaged stretch of tarmac or a dead lamp may look small, yet it can cause falls, traffic and worry after dark. Often many residents notice it and each assumes someone else has complained.</p>
          <p>Here the issue is written once, in one place. Others add their support instead of starting from zero, and the status stays visible to all.</p>
          <Link className="btn small" href="/about">Our story</Link>
        </div>
        <Photo name="street" className="round" />
      </section>

      <h2>What you gain</h2>
      <div className="grid four">
        {WHY.map(([Icon, t, d]) => (
          <div className="glass box" key={t}><span className="icon"><Icon /></span><h3>{t}</h3><p className="muted">{d}</p></div>
        ))}
      </div>

      <h2>Pick a problem type</h2>
      <div className="grid">
        {Object.entries(CATEGORIES).map(([k, c]) => (
          <Link className="card glass" href={"/report?type=" + k} key={k}>
            <Photo name={k} />
            <div className="card-body"><h3><c.icon color={c.color} /> {c.label}</h3><p className="muted">{c.about}</p></div>
          </Link>
        ))}
      </div>

      <h2>Three simple moves</h2>
      <div className="grid">
        {PATH.map(([Icon, t, d]) => (
          <div className="glass box" key={t}><span className="icon"><Icon /></span><h3>{t}</h3><p className="muted">{d}</p></div>
        ))}
      </div>

      <section className="split cta glass">
        <Photo name="avenue" className="round" />
        <div>
          <h2>Seen something today?</h2>
          <p>Open the board to check if a neighbour already mentioned it, or start a fresh entry.</p>
          <div className="row">
            <Link className="btn" href="/dashboard">Open the board</Link>
            <Link className="btn ghost" href="/faq">Have doubts?</Link>
          </div>
        </div>
      </section>
    </>
  );
}
