"use client";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";

const KEY = "civicfix-demo-user";
const EVENT = "civicfix-auth";

const readDemo = () => {
  try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
};

// Demo login lives only in the browser, so it needs no keys or server settings
export function demoLogin(name) {
  try { localStorage.setItem(KEY, JSON.stringify({ name })); return true; }
  catch { return false; }
}

export default function useAuth() {
  const { data, status } = useSession();
  const [demo, setDemo] = useState(undefined);

  useEffect(() => {
    const sync = () => setDemo(readDemo());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const user = data?.user || demo || null;
  const loading = !user && (demo === undefined || status === "loading");

  const logout = () => {
    try { localStorage.removeItem(KEY); } catch {}
    window.dispatchEvent(new Event(EVENT));
    if (data) signOut({ callbackUrl: "/" });
    else window.location.assign("/");
  };

  return { user, loading, logout };
}