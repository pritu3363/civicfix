"use client";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import useAuth from "./useAuth";

export default function Guard({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const path = usePathname();
  useEffect(() => {
    if (!loading && !user) router.replace("/login?next=" + encodeURIComponent(path + window.location.search));
  }, [loading, user, router, path]);
  if (!user) return <p className="center muted">Loading…</p>;
  return children(user);
}