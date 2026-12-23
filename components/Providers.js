"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { SessionProvider } from "next-auth/react";
import { SEED } from "@/lib/data";

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);
const KEY = "civicfix-v2";

// Demo storage: saved in this browser only. Swap for a database to share between users.
function Store({ children }) {
  const [state, setState] = useState({ issues: SEED, voted: {} });
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved?.issues) setState(saved);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch { setToast("Browser storage is full. Newest changes may not be saved."); }
  }, [state, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const update = (id, fn) =>
    setState((s) => ({ ...s, issues: s.issues.map((i) => (i.id === id ? fn(i) : i)) }));

  const api = {
    ...state,
    ready,
    notify: setToast,
    add(issue) {
      setState((s) => ({ ...s, issues: [issue, ...s.issues] }));
    },
    remove(id) {
      setState((s) => ({ ...s, issues: s.issues.filter((i) => i.id !== id) }));
    },
    vote(id, user) {
      const k = user + ":" + id;
      setState((s) => {
        const on = !s.voted[k];
        return {
          voted: { ...s.voted, [k]: on },
          issues: s.issues.map((i) => (i.id === id ? { ...i, votes: i.votes + (on ? 1 : -1) } : i)),
        };
      });
    },
    setStatus(id, status) { update(id, (i) => ({ ...i, status })); setToast("Status changed to " + status); },
    comment(id, c) { update(id, (i) => ({ ...i, comments: [...i.comments, c] })); },
  };

  return (
    <Ctx.Provider value={api}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </Ctx.Provider>
  );
}

export default function Providers({ children }) {
  return (
    <SessionProvider>
      <Store>{children}</Store>
    </SessionProvider>
  );
}
