import Link from "next/link";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock, FaTools } from "react-icons/fa";
import { SITE } from "@/lib/site";

const COLS = {
  Explore: [["Dashboard", "/dashboard"], ["City map", "/map"], ["New report", "/report"], ["My profile", "/profile"]],
  Learn: [["About us", "/about"], ["User guide", "/how-it-works"], ["Questions", "/faq"], ["Safety", "/safety"]],
  Legal: [["Privacy", "/privacy"], ["Terms", "/terms"], ["Photo credits", "/credits"], ["Contact", "/contact"]],
};

export default function Footer() {
  return (
    <footer>
      <div className="foot">
        <div className="foot-about">
          <p className="brand"><FaTools /> {SITE.name}</p>
          <p>A shared notice board for the streets we live on.</p>
        </div>
        {Object.entries(COLS).map(([h, links]) => (
          <div key={h}><h4>{h}</h4>{links.map(([t, href]) => <Link key={href} href={href}>{t}</Link>)}</div>
        ))}
        <address>
          <h4>Reach us</h4>
          <a href={"mailto:" + SITE.email}><FaEnvelope /> {SITE.email}</a>
          <a href={"tel:" + SITE.phone.replace(/\s/g, "")}><FaPhoneAlt /> {SITE.phone}</a>
          <span><FaMapMarkerAlt /> {SITE.address}</span>
          <span><FaClock /> {SITE.hours}</span>
        </address>
      </div>
      <p className="copy">© {new Date().getFullYear()} {SITE.name}. Independent project, not a government service.</p>
    </footer>
  );
}
