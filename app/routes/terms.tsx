import type { Route } from "./+types/terms";
import Footer from "../components/Footer";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Terms of Service | Parionyx" },
    { name: "description", content: "Terms of Service and conditions for Parionyx Tech Solutions." },
  ];
}

export default function Terms() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, padding: "10rem 2rem 5rem", maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
        <h1 style={{ fontSize: "3rem", fontWeight: 800, marginBottom: "1rem", color: "#0f1729" }}>Terms of Service</h1>
        <p style={{ fontSize: "1.2rem", color: "#64748b", maxWidth: "800px" }}>
          This page is currently under construction.
        </p>
      </div>
      <Footer />
    </div>
  );
}
