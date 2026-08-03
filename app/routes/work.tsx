import type { Route } from "./+types/work";
import Footer from "../components/Footer";
import { Link } from "react-router";
import { ArrowRight, BarChart3, Clock, TrendingUp } from "lucide-react";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Our Work & Case Studies | Parionyx Tech Solutions" },
    { name: "description", content: "Explore our portfolio of digital transformations, website developments, and AI automations that have driven real business growth." },
  ];
}

const caseStudies = [
  {
    client: "Apex Real Estate Builders",
    industry: "Real Estate",
    tag: "Website + CRM",
    problem: "They were losing 40% of their leads because their old WordPress site was slow, and their sales team was manually tracking leads on Excel sheets.",
    solution: "We built a lightning-fast Next.js website optimized for local SEO, and integrated a Custom Lead Management CRM that automatically captures and assigns leads.",
    results: [
      { metric: "300%", label: "Increase in Lead Capture" },
      { metric: "1.2s", label: "Page Load Time" },
      { metric: "0", label: "Leads Lost" }
    ],
    color: "from-blue-500 to-cyan-500"
  },
  {
    client: "Dr. Sharma's Dental Clinic",
    industry: "Healthcare",
    tag: "Local SEO + Website",
    problem: "Despite being a top dentist, they weren't ranking on Google Maps and were relying entirely on word-of-mouth for new patients.",
    solution: "We developed a conversion-optimized Landing Page and completely overhauled their Google Business Profile with weekly posts, review strategies, and local keyword targeting.",
    results: [
      { metric: "#1", label: "Ranking on Local Maps" },
      { metric: "45+", label: "New Patient Calls/mo" },
      { metric: "5.0", label: "Google Rating Built" }
    ],
    color: "from-emerald-500 to-teal-500"
  },
  {
    client: "TechFlow Logistics",
    industry: "B2B Services",
    tag: "AI Automation",
    problem: "Their customer support team was overwhelmed with repetitive 'Where is my order?' queries, causing 24+ hour delay times in responses.",
    solution: "We deployed an AI WhatsApp Agent integrated with their tracking database that instantly responds to customer queries 24/7 without human intervention.",
    results: [
      { metric: "85%", label: "Queries Handled by AI" },
      { metric: "< 2s", label: "Average Response Time" },
      { metric: "₹40k", label: "Monthly Cost Saved" }
    ],
    color: "from-violet-500 to-purple-500"
  }
];

export default function Work() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#f8fafc" }}>
      <div style={{ flex: 1, padding: "8rem 1.5rem 5rem", maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
        
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, color: "#0f1729", letterSpacing: "-0.03em", marginBottom: "1rem" }}>
            Our Work
          </h1>
          <p style={{ fontSize: "1.25rem", color: "#64748b", maxWidth: "700px", margin: "0 auto" }}>
            We don't just build websites. We engineer systems that solve complex business problems and drive measurable growth.
          </p>
        </div>

        {/* Case Studies */}
        <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
          {caseStudies.map((study, idx) => (
            <div 
              key={idx} 
              style={{
                background: "white",
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "0 10px 40px rgba(0,0,0,0.04)",
                border: "1px solid #e2e8f0"
              }}
            >
              <div style={{ 
                height: "12px", 
                width: "100%", 
                background: `linear-gradient(to right, ${idx === 0 ? '#0ea5e9, #06b6d4' : idx === 1 ? '#10b981, #14b8a6' : '#8b5cf6, #a855f7'})` 
              }} />
              
              <div style={{ padding: "3rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem" }}>
                
                {/* Left: Context */}
                <div>
                  <div style={{ display: "inline-block", padding: "0.25rem 0.75rem", background: "#f1f5f9", color: "#475569", borderRadius: "99px", fontSize: "0.875rem", fontWeight: 600, marginBottom: "1rem" }}>
                    {study.industry} · {study.tag}
                  </div>
                  <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f1729", marginBottom: "2rem" }}>
                    {study.client}
                  </h2>
                  
                  <div style={{ marginBottom: "1.5rem" }}>
                    <h3 style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#94a3b8", fontWeight: 700, marginBottom: "0.5rem" }}>
                      The Problem
                    </h3>
                    <p style={{ color: "#475569", lineHeight: 1.6 }}>{study.problem}</p>
                  </div>
                  
                  <div>
                    <h3 style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#0ea5e9", fontWeight: 700, marginBottom: "0.5rem" }}>
                      Our Solution
                    </h3>
                    <p style={{ color: "#475569", lineHeight: 1.6 }}>{study.solution}</p>
                  </div>
                </div>
                
                {/* Right: Results */}
                <div style={{ background: "#f8fafc", borderRadius: "16px", padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f1729", marginBottom: "2rem", textAlign: "center" }}>
                    Measurable Results
                  </h3>
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    {study.results.map((result, rIdx) => (
                      <div key={rIdx} style={{ display: "flex", alignItems: "center", gap: "1.5rem", background: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
                        <div style={{ fontSize: "2rem", fontWeight: 800, color: idx === 0 ? '#0ea5e9' : idx === 1 ? '#10b981' : '#8b5cf6', width: "100px" }}>
                          {result.metric}
                        </div>
                        <div style={{ color: "#475569", fontWeight: 500, fontSize: "1.1rem" }}>
                          {result.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: "6rem" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#0f1729", marginBottom: "1.5rem" }}>Ready for your own success story?</h2>
          <Link 
            to="/schedule" 
            style={{ 
              display: "inline-flex", 
              alignItems: "center", 
              gap: "0.5rem", 
              background: "linear-gradient(135deg, #0f1729, #1e293b)", 
              color: "white", 
              padding: "1rem 2rem", 
              borderRadius: "99px", 
              fontWeight: 700,
              fontSize: "1.1rem",
              textDecoration: "none",
              boxShadow: "0 10px 25px rgba(15, 23, 41, 0.2)",
              transition: "transform 0.2s"
            }}
          >
            Book a Free Consultation <ArrowRight size={20} />
          </Link>
        </div>

      </div>
      <Footer />
    </div>
  );
}
