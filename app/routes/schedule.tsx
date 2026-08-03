import type { Route } from "./+types/schedule";
import Footer from "../components/Footer";
import ProjectWizard from "../components/ProjectWizard";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Book Consultation | Parionyx" },
    { name: "description", content: "Schedule a free discovery call to discuss your digital transformation needs." },
  ];
}

export default function Schedule() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#f8fafc" }}>
      <div style={{ flex: 1, padding: "8rem 2rem 5rem", maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h1 style={{ fontSize: "3.5rem", fontWeight: 800, marginBottom: "1rem", color: "#0f1729", letterSpacing: "-0.03em" }}>Let's build something great.</h1>
          <p style={{ fontSize: "1.25rem", color: "#64748b", maxWidth: "600px", margin: "0 auto" }}>
            Fill out the form below to help us understand your project, or reach out directly on WhatsApp for a faster response.
          </p>
        </div>
        
        {/* We use the ProjectWizard component but render it statically inline instead of as a modal for the dedicated page */}
        <div style={{ maxWidth: "700px", margin: "0 auto", background: "white", borderRadius: "24px", boxShadow: "0 20px 40px rgba(0,0,0,0.05)", padding: "2rem" }}>
             <p style={{textAlign: "center", padding: "3rem", color: "#64748b"}}>Calendar Embed or Contact Form goes here.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
