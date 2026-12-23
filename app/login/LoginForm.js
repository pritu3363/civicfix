"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaUser } from "react-icons/fa";
import Photo from "@/components/Photo";
import { demoLogin } from "@/components/useAuth";

const nextUrl = () => {
  const n = new URLSearchParams(window.location.search).get("next");
  return n && n.startsWith("/") && !n.startsWith("//") && !n.includes("\\") ? n : "/dashboard";
};

export default function LoginForm({ google }) {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const withGoogle = () => {
    if (!google) return setMsg("Google login abhi set up nahi hai. .env.local mein Google keys daalein (README dekhein). Tab tak neeche naam likh kar demo use karein.");
    signIn("google", { callbackUrl: nextUrl() });
  };

  const withName = (e) => {
    e.preventDefault();
    if (!name.trim()) return setMsg("Pehle apna naam likhiye.");
    if (!demoLogin(name.trim())) return setMsg("Browser storage band hai. Normal window mein kholiye.");
    window.location.replace(nextUrl());
  };

  return (
    <div className="glass panel narrow">
      <Photo name="hero" className="preview" />
      <h1>Welcome back</h1>
      <p className="muted">Log in to report and support city problems.</p>
      <button type="button" className="btn ghost full" onClick={withGoogle}>
        <FcGoogle size={20} /> Continue with Google
      </button>
      <div className="or">or try the demo</div>
      <form onSubmit={withName}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" maxLength={40} required aria-label="Your name" />
        <button type="submit" className="btn full"><FaUser /> Enter demo</button>
      </form>
      {msg && <p className="hint" role="alert">{msg}</p>}
    </div>
  );
}