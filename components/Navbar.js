"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import useAuth from "./useAuth";
import { FaMapMarkedAlt, FaThLarge, FaPlusCircle, FaUser, FaBars, FaTimes, FaSignOutAlt, FaTools, FaInfoCircle } from "react-icons/fa";

const LINKS = [
  ["/dashboard", "Dashboard", FaThLarge],
  ["/report", "Report", FaPlusCircle],
  ["/map", "Map", FaMapMarkedAlt],
  ["/profile", "Profile", FaUser],
  ["/about", "About", FaInfoCircle],
];

export default function Navbar() {
  const path = usePathname();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <header className="nav glass">
      <Link href="/" className="brand" onClick={() => setOpen(false)}><FaTools /> CivicFix</Link>
      <button className="menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
        {open ? <FaTimes /> : <FaBars />}
      </button>
      <nav className={open ? "open" : ""}>
        {LINKS.map(([href, label, Icon]) => (
          <Link key={href} href={href} className={path === href ? "active" : ""} onClick={() => setOpen(false)}>
            <Icon /> {label}
          </Link>
        ))}
        {user ? (
          <button className="btn small ghost" onClick={logout}><FaSignOutAlt /> Log out</button>
        ) : (
          <Link className="btn small" href="/login" onClick={() => setOpen(false)}>Log in</Link>
        )}
      </nav>
    </header>
  );
}