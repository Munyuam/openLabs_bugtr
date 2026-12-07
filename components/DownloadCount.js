"use client";

import { useEffect, useState } from "react";

const RELEASE_API =
  "https://api.github.com/repos/Munyuam/openLabs_bugtr/releases/tags/V1.x.x";
  
export default function DownloadCount({ className = "" }) {
  const [count, setCount] = useState(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const res = await fetch(RELEASE_API, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) return;
        const data = await res.json();
        const total = (data.assets || []).reduce(
          (sum, asset) => sum + (asset.download_count || 0),
          0,
        );
        if (active) setCount(total);
      } catch {
        // ignore
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <span className={className}>
      {count === null ? "—" : count.toLocaleString()}
    </span>
  );
}
