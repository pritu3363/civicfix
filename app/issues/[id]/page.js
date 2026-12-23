"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { FaThumbsUp, FaShareAlt, FaTrashAlt, FaArrowLeft, FaMapMarkerAlt, FaCheck } from "react-icons/fa";
import Guard from "@/components/Guard";
import Map from "@/components/Map";
import Photo from "@/components/Photo";
import { badge } from "@/components/IssueCard";
import { useStore } from "@/components/Providers";
import { CATEGORIES, STATUSES } from "@/lib/data";

export default function Issue() {
  const { id } = useParams();
  const router = useRouter();
  const s = useStore();
  const [text, setText] = useState("");
  const issue = s.issues.find((i) => i.id === id);

  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); s.notify("Link copied"); }
    catch { s.notify("Copy the link from the address bar."); }
  };

  return (
    <Guard>
      {(u) => {
        if (!issue) return <p className="center muted">{s.ready ? <>Report not found. <Link href="/dashboard">Back to dashboard</Link></> : "Loading…"}</p>;
        const me = u.email || u.name;
        const cat = CATEGORIES[issue.category];
        const step = STATUSES.indexOf(issue.status);
        return (
          <article className="glass panel">
            <Link href="/dashboard" className="muted"><FaArrowLeft /> Back</Link>
            {issue.image ? <img className="preview" src={issue.image} alt="" /> : <Photo name={issue.category} className="preview" />}
            <div className="row">
              <span className="tag" style={{ color: cat.color }}><cat.icon /> {cat.label}</span>
              <span className={badge(issue.status)}>{issue.status}</span>
            </div>
            <h1>{issue.title}</h1>
            <p className="muted"><FaMapMarkerAlt /> {issue.area} · {issue.date} · by {issue.author}</p>
            <p>{issue.description}</p>
            <ol className="steps">
              {STATUSES.map((x, n) => <li key={x} className={n <= step ? "done" : ""}><span>{n <= step ? <FaCheck /> : n + 1}</span>{x}</li>)}
            </ol>
            <div className="row">
              <button className={"btn " + (s.voted[me + ":" + id] ? "" : "ghost")} onClick={() => s.vote(id, me)}><FaThumbsUp /> {issue.votes} upvotes</button>
              <button className="btn ghost" onClick={share}><FaShareAlt /> Share</button>
              {issue.owner === me && <button className="btn ghost" onClick={() => { if (confirm("Delete this report?")) { s.remove(id); router.push("/dashboard"); } }}><FaTrashAlt /> Delete</button>}
            </div>
            <label>Change status (demo of the city officer view)
              <select value={issue.status} onChange={(e) => s.setStatus(id, e.target.value)}>
                {STATUSES.map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <Map issues={[issue]} picked={null} />
            <h2>Comments ({issue.comments.length})</h2>
            {issue.comments.map((c, n) => <div className="comment" key={n}><b>{c.author}</b><p>{c.text}</p></div>)}
            <form className="row nowrap" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; s.comment(id, { author: u.name, text: text.trim() }); setText(""); }}>
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment" maxLength={300} aria-label="Comment" />
              <button className="btn">Post</button>
            </form>
          </article>
        );
      }}
    </Guard>
  );
}
