"use client";

import { useEffect, useState } from "react";
import { HiEye } from "react-icons/hi";

// Free, key-less counter (https://abacus.jasoncameron.dev). The namespace is a neutral id.
// A visit is counted once per browser session; local previews are never counted.
const API = "https://abacus.jasoncameron.dev";
const COUNTER = "pf-7k2m9q/visits";
const SESSION_FLAG = "pf-visit-counted";

export default function VisitCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const local = ["localhost", "127.0.0.1"].includes(window.location.hostname);
    let counted = false;
    try {
      counted = sessionStorage.getItem(SESSION_FLAG) === "1";
    } catch {}
    const action = local || counted ? "get" : "hit";

    fetch(`${API}/${action}/${COUNTER}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { value?: number }) => {
        if (typeof d.value === "number") setCount(d.value);
        if (action === "hit") {
          try {
            sessionStorage.setItem(SESSION_FLAG, "1");
          } catch {}
        }
      })
      .catch(() => setCount(null));
  }, []);

  if (count === null) return null;
  return (
    <p className="mt-1.5 inline-flex items-center gap-1.5" title="Total visits since December 2026 (one per browser session)">
      <HiEye className="h-3.5 w-3.5" aria-hidden />
      {count.toLocaleString("en-US")} {count === 1 ? "visit" : "visits"}
    </p>
  );
}
