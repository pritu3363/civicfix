"use client";
import { useState } from "react";
import Link from "next/link";
import { FaSearch, FaClipboardList, FaClock, FaTools, FaCheckCircle, FaPlus } from "react-icons/fa";
import Guard from "@/components/Guard";
import IssueCard from "@/components/IssueCard";
import { useStore } from "@/components/Providers";
import { CATEGORIES, STATUSES } from "@/lib/data";

export default function Dashboard() {
  const { issues } = useStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("votes");

  const list = issues
    .filter((i) => (cat === "all" || i.category === cat) && (status === "all" || i.status === status))
    .filter((i) => (i.title + " " + i.area).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "votes" ? b.votes - a.votes : b.date.localeCompare(a.date)));

  const count = (s) => issues.filter((i) => i.status === s).length;
  const stats = [
    [FaClipboardList, "All reports", issues.length],
    [FaClock, "Waiting", count("Reported")],
    [FaTools, "In progress", count("In Progress")],
    [FaCheckCircle, "Resolved", count("Resolved")],
  ];

  return (
    <Guard>
      {(u) => (
        <>
          <div className="row between">
            <h1>Hello, {u.name?.split(" ")[0]}</h1>
            <Link className="btn" href="/report"><FaPlus /> New report</Link>
          </div>
          <div className="grid stats">
            {stats.map(([Icon, label, n]) => (
              <div className="glass box" key={label}>
                <span className="icon"><Icon /></span>
                <strong>{n}</strong>
                <span className="muted">{label}</span>
              </div>
            ))}
          </div>
          <div className="glass filters">
            <label className="search"><FaSearch /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or area" aria-label="Search" /></label>
            <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
              <option value="all">All categories</option>
              {Object.entries(CATEGORIES).map(([k, c]) => <option key={k} value={k}>{c.label}</option>)}
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
              <option value="all">All statuses</option>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
              <option value="votes">Most upvoted</option>
              <option value="new">Newest</option>
            </select>
          </div>
          {list.length ? (
            <div className="grid">{list.map((i) => <IssueCard key={i.id} issue={i} user={u.email || u.name} />)}</div>
          ) : (
            <p className="center muted">No reports match. Try changing the filters.</p>
          )}
        </>
      )}
    </Guard>
  );
}
