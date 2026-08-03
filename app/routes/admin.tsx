import { Studio } from "sanity";
import { config } from "../sanity/config";
import { useEffect, useState } from "react";

export function meta() {
  return [
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div style={{ padding: '3rem', fontFamily: 'Inter, sans-serif', background: '#FAFAFA', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 600, color: '#171717' }}>Loading Parionyx CMS...</div>
      </div>
    );
  }

  return (
    <div style={{ height: "100vh", width: "100vw", position: "fixed", top: 0, left: 0, zIndex: 99999 }}>
      <Studio config={config} />
    </div>
  );
}
