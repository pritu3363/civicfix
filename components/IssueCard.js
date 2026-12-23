"use client";
import Link from "next/link";
import { FaThumbsUp, FaMapMarkerAlt, FaComment } from "react-icons/fa";
import { CATEGORIES } from "@/lib/data";
import Photo from "./Photo";
import { useStore } from "./Providers";

export const badge = (s) => "badge " + s.replace(" ", "-").toLowerCase();

export default function IssueCard({ issue, user }) {
  const { vote, voted } = useStore();
  const cat = CATEGORIES[issue.category];
  const on = voted[user + ":" + issue.id];
  return (
    <article className="card glass">
      <Link href={"/issues/" + issue.id}>
        {issue.image ? <img src={issue.image} alt="" loading="lazy" /> : <Photo name={issue.category} />}
      </Link>
      <div className="card-body">
        <div className="row between">
          <span className="tag" style={{ color: cat.color }}><cat.icon /> {cat.label}</span>
          <span className={badge(issue.status)}>{issue.status}</span>
        </div>
        <h3><Link href={"/issues/" + issue.id}>{issue.title}</Link></h3>
        <p className="muted"><FaMapMarkerAlt /> {issue.area}</p>
        <div className="row between">
          <button className={"btn small " + (on ? "" : "ghost")} onClick={() => vote(issue.id, user)} aria-pressed={!!on}>
            <FaThumbsUp /> {issue.votes}
          </button>
          <span className="muted"><FaComment /> {issue.comments.length}</span>
        </div>
      </div>
    </article>
  );
}
