"use client";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import Banner from "@/components/Banner";
import { SITE } from "@/lib/site";

export default function Contact() {
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(f.get("subject"))}&body=${encodeURIComponent(f.get("message") + "\n\nFrom: " + f.get("name"))}`;
  };
  return (
    <>
      <Banner photo="hero" title="Talk to us" text="Ideas, corrections or partnership requests are welcome." />
      <div className="split top">
        <div className="glass box prose">
          <h2>Details</h2>
          <p><FaEnvelope /> {SITE.email}</p><p><FaPhoneAlt /> {SITE.phone}</p><p><FaMapMarkerAlt /> {SITE.address}</p><p className="muted">{SITE.hours}</p>
        </div>
        <form className="glass panel" onSubmit={send}>
          <label>Your name<input name="name" required /></label>
          <label>Subject<input name="subject" required /></label>
          <label>Message<textarea name="message" rows={5} required /></label>
          <button className="btn"><FaPaperPlane /> Open in email app</button>
        </form>
      </div>
    </>
  );
}
