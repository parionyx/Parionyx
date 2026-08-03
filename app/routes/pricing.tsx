import type { Route } from "./+types/pricing";
import Footer from "../components/Footer";
import { CheckCircle, Rocket, TrendingUp, Gem, Building2 } from "lucide-react";
import { Link, useLoaderData } from "react-router";
import { client } from "../lib/sanity/client";
import { pricingPageQuery } from "../lib/sanity/queries";
import { mapSeoMetadata } from "../lib/sanity/seo";

export async function clientLoader() {
  const pageData = await client.fetch(pricingPageQuery);
  
  if (!pageData) {
    throw new Response("Pricing Page Not Found in CMS", { status: 404 });
  }
  
  return { pageData };
}

export function meta({ data }: Route.MetaArgs) {
  const pageData = data?.pageData;
  if (!pageData) return [{ title: "Pricing | Parionyx" }];
  
  return mapSeoMetadata(pageData.seo, {
    title: "Website Development Pricing Gurgaon | Parionyx Tech Solutions",
    description: "Transparent pricing for website development, AI automation, and branding in Gurgaon. Choose the right growth package for your business.",
  });
}

const getTierIcon = (name: string) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("starter") || lowerName.includes("basic")) {
    return <Rocket size={24} style={{ color: "var(--color-brand-primary)" }} />;
  }
  if (lowerName.includes("growth")) {
    return <TrendingUp size={24} style={{ color: "var(--color-brand-primary)" }} />;
  }
  if (lowerName.includes("pro") || lowerName.includes("popular")) {
    return <Gem size={24} style={{ color: "var(--color-brand-primary)" }} />;
  }
  return <Building2 size={24} style={{ color: "var(--color-brand-primary)" }} />;
};

export default function Pricing() {
  const { pageData } = useLoaderData<typeof clientLoader>();
  const { hero, packages } = pageData;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#f8fafc" }}>
      <div style={{ flex: 1, padding: "8rem 1.5rem 5rem", maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
        
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)", fontWeight: 800, color: "#0f1729", letterSpacing: "-0.03em", marginBottom: "1rem" }}>
            {hero?.heading || "Website Development Pricing Gurgaon"}
          </h1>
          <p style={{ fontSize: "1.25rem", color: "#64748b", maxWidth: "700px", margin: "0 auto" }}>
            {hero?.subheading || "Transparent packages designed to scale with your business."}
          </p>
        </div>

        {/* Pricing Grid */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
          gap: "2rem",
          alignItems: "stretch"
        }}>
          {packages && packages.map((tier: any, index: number) => (
            <div 
              key={index} 
              style={{
                background: "white",
                borderRadius: "24px",
                padding: "3rem 2rem",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                border: tier.popular ? "2px solid var(--color-brand-primary)" : "1px solid #e2e8f0",
                boxShadow: tier.popular ? "0 10px 30px rgba(0, 112, 243, 0.08)" : "0 4px 6px rgba(0,0,0,0.02)",
                transform: tier.popular ? "scale(1.03)" : "none",
                zIndex: tier.popular ? 1 : 0
              }}
            >
              {tier.popular && (
                <span style={{
                  position: "absolute",
                  top: "-12px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "var(--color-brand-primary)",
                  color: "white",
                  padding: "0.25rem 1rem",
                  borderRadius: "99px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em"
                }}>
                  Most Popular
                </span>
              )}

              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                {getTierIcon(tier.name)}
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f1729" }}>{tier.name}</h3>
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: "0.25rem", marginBottom: "1rem" }}>
                <span style={{ fontSize: "2.5rem", fontWeight: 800, color: "#0f1729", letterSpacing: "-0.02em" }}>{tier.price}</span>
                <span style={{ color: "#64748b", fontSize: "0.875rem" }}>/{tier.period || "one-time"}</span>
              </div>

              <p style={{ color: "#64748b", fontSize: "0.95rem", lineHeight: 1.5, marginBottom: "2rem", flexShrink: 0 }}>
                {tier.description}
              </p>

              <div style={{ height: "1px", background: "#f1f5f9", marginBottom: "2rem" }} />

              <ul style={{ 
                listStyleType: "none", 
                padding: 0, 
                margin: "0 0 3rem 0", 
                display: "flex", 
                flexDirection: "column", 
                gap: "1rem",
                flex: 1
              }}>
                {tier.features && tier.features.map((feature: string, fIdx: number) => (
                  <li key={fIdx} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "0.95rem", color: "#475569", lineHeight: 1.4 }}>
                    <CheckCircle size={18} style={{ color: "var(--color-brand-primary)", flexShrink: 0, marginTop: "0.1rem" }} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link 
                to={tier.cta?.url || "/schedule"}
                style={{
                  display: "block",
                  textAlign: "center",
                  padding: "1rem 2rem",
                  borderRadius: "99px",
                  fontWeight: 700,
                  textDecoration: "none",
                  transition: "all 0.2s",
                  background: tier.popular ? "var(--color-brand-primary)" : "#0f1729",
                  color: "white",
                  boxShadow: tier.popular ? "0 10px 25px rgba(0, 112, 243, 0.2)" : "none"
                }}
              >
                {tier.cta?.label || "Get Started"}
              </Link>
            </div>
          ))}
        </div>

      </div>
      <Footer />
    </div>
  );
}
