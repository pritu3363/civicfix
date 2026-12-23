"use client";
import { usePathname, useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";

export default function BackButton() {
  const path = usePathname();
  const router = useRouter();
  // Home needs no back button; report detail pages already have their own
  if (path === "/" || path.startsWith("/issues/")) return null;
  const goBack = () => (window.history.length > 1 ? router.back() : router.push("/"));
  return (
    <button type="button" className="btn small ghost back" onClick={goBack}>
      <FaArrowLeft /> Back
    </button>
  );
}