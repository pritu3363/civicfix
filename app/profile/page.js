"use client";
import Link from "next/link";
import { FaUserCircle, FaMedal } from "react-icons/fa";
import Guard from "@/components/Guard";
import IssueCard from "@/components/IssueCard";
import { useStore } from "@/components/Providers";

export default function Profile() {
  const { issues } = useStore();
  return (
    <Guard>
      {(u) => {
        const me = u.email || u.name;
        const mine = issues.filter((i) => i.owner === me);
        const level = mine.length >= 10 ? "City Hero" : mine.length >= 3 ? "Active Citizen" : "New Neighbour";
        return (
          <>
            <div className="glass panel narrow">
              {u.image ? <img className="avatar" src={u.image} alt="" referrerPolicy="no-referrer" /> : <FaUserCircle size={72} />}
              <h1>{u.name}</h1>
              {u.email && <p className="muted">{u.email}</p>}
              <span className="pill"><FaMedal /> {level}</span>
              <p>{mine.length} reports · {mine.filter((i) => i.status === "Resolved").length} resolved</p>
            </div>
            <h2>My reports</h2>
            {mine.length ? <div className="grid">{mine.map((i) => <IssueCard key={i.id} issue={i} user={me} />)}</div>
              : <p className="center muted">No reports yet. <Link href="/report">Make your first one</Link>.</p>}
          </>
        );
      }}
    </Guard>
  );
}
