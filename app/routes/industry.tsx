import type { Route } from "./+types/industry";
import { Link } from "react-router";
import Footer from "../components/Footer";
import { Briefcase, ArrowRight, CheckCircle2 } from "lucide-react";

const formatSlug = (slug: string) => {
    return slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
    const industrySlug = params.industry || "";
    
    // In production, fetch from a CMS. Here we load our JSON dynamically.
    try {
        const industryData = await import(`../data/industries/${industrySlug}.json`);
        return { data: industryData.default, found: true };
    } catch (error) {
        return { data: null, found: false };
    }
}

export function meta({ params, data }: Route.MetaArgs) {
    const industryName = formatSlug(params.industry || "");
    
    return [
        { title: data?.found && data?.data?.hero?.headline 
            ? `${data.data.hero.headline} | Parionyx` 
            : `Digital Transformation & AI for ${industryName} | Parionyx` },
        { name: "description", content: data?.found && data?.data?.hero?.subheadline 
            ? data.data.hero.subheadline 
            : `Custom CRM, Websites, and AI Automation specifically engineered for the ${industryName} industry.` }
    ];
}

export default function Industry({ loaderData, params }: Route.ComponentProps) {
    const industryName = formatSlug(params.industry || "");
    const { data, found } = loaderData;

    return (
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#f8fafc" }}>
            
            {/* Schema Injection */}
            {found && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Service",
                            "name": `Digital Transformation for ${industryName}`,
                            "provider": {
                                "@type": "Organization",
                                "name": "Parionyx Tech Solutions"
                            },
                            "audience": {
                                "@type": "Audience",
                                "audienceType": industryName
                            }
                        })
                    }}
                />
            )}

            <div style={{ flex: 1, padding: "8rem 1.5rem 5rem", maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
                
                {/* Hero Section */}
                <div style={{ textAlign: "center", marginBottom: "5rem" }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", background: "#f1f5f9", color: "#475569", borderRadius: "99px", fontSize: "0.875rem", fontWeight: 700, marginBottom: "1.5rem" }}>
                        <Briefcase size={16} /> Industry Solutions
                    </div>
                    
                    <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, color: "#0f1729", letterSpacing: "-0.03em", marginBottom: "1.5rem", textTransform: 'capitalize', maxWidth: "900px", margin: "0 auto 1.5rem" }}>
                        {found ? data.hero.headline : `Technology Solutions for ${industryName}`}
                    </h1>
                    
                    <p style={{ fontSize: "1.25rem", color: "#64748b", maxWidth: "800px", margin: "0 auto", lineHeight: 1.6 }}>
                        {found ? data.hero.subheadline : `We build bespoke AI automation, CRM systems, and high-performance websites for the ${industryName} sector.`}
                    </p>
                    
                    <div style={{ marginTop: "2.5rem", display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
                        <Link to="/schedule" style={{ display: "inline-block", background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: "white", padding: "1rem 2.5rem", borderRadius: "99px", fontWeight: 700, textDecoration: "none", boxShadow: "0 10px 25px rgba(14,165,233,0.3)" }}>
                            Book a Strategy Call
                        </Link>
                        <Link to="/work" style={{ display: "inline-block", background: "white", color: "#0f1729", padding: "1rem 2.5rem", borderRadius: "99px", fontWeight: 700, textDecoration: "none", border: "1px solid #e2e8f0" }}>
                            View Case Studies
                        </Link>
                    </div>
                </div>

                {/* Industry Pain Points */}
                {found && data.painPoints && (
                    <div style={{ marginBottom: "5rem" }}>
                        <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f1729", marginBottom: "2rem", textAlign: "center" }}>Solving The Core Challenges</h2>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
                            {data.painPoints.map((point: any, i: number) => (
                                <div key={i} style={{ background: "white", padding: "2.5rem", borderRadius: "16px", border: "1px solid #fee2e2", borderTop: "4px solid #ef4444", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
                                    <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f1729", marginBottom: "1rem" }}>{point.title}</h3>
                                    <p style={{ color: "#475569", lineHeight: 1.6 }}>{point.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Feature Translation */}
                {found && data.features && (
                    <div style={{ marginBottom: "5rem" }}>
                        <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f1729", marginBottom: "2rem", textAlign: "center" }}>Our Custom Solutions</h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "900px", margin: "0 auto" }}>
                            {data.features.map((feature: any, i: number) => (
                                <div key={i} style={{ display: "flex", gap: "1.5rem", background: "white", padding: "2rem", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
                                    <div style={{ marginTop: "0.25rem" }}><CheckCircle2 size={24} style={{ color: "#10b981" }} /></div>
                                    <div>
                                        <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f1729", marginBottom: "0.5rem" }}>{feature.title}</h3>
                                        <p style={{ color: "#475569", lineHeight: 1.6 }}>{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Vertical Case Study */}
                {found && data.caseStudy && (
                    <div style={{ marginBottom: "5rem" }}>
                        <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f1729", marginBottom: "2rem", textAlign: "center" }}>Proven ROI</h2>
                        
                        <div style={{ background: "white", padding: "3rem", borderRadius: "24px", border: "1px solid #e2e8f0", boxShadow: "0 10px 40px rgba(0,0,0,0.03)", display: "flex", flexWrap: "wrap", gap: "3rem" }}>
                            <div style={{ flex: "1 1 400px" }}>
                                <div style={{ display: "inline-block", padding: "0.25rem 0.75rem", background: "#f1f5f9", color: "#475569", borderRadius: "99px", fontSize: "0.875rem", fontWeight: 600, marginBottom: "1rem" }}>
                                    {industryName} Case Study
                                </div>
                                <h3 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#0f1729", marginBottom: "1.5rem" }}>{data.caseStudy.client}</h3>
                                <div style={{ marginBottom: "1.5rem" }}>
                                    <strong style={{ color: "#64748b", textTransform: "uppercase", fontSize: "0.85rem", letterSpacing: "0.05em", display: "block", marginBottom: "0.5rem" }}>The Problem</strong>
                                    <p style={{ color: "#475569" }}>{data.caseStudy.problem}</p>
                                </div>
                                <div>
                                    <strong style={{ color: "#0ea5e9", textTransform: "uppercase", fontSize: "0.85rem", letterSpacing: "0.05em", display: "block", marginBottom: "0.5rem" }}>The Solution</strong>
                                    <p style={{ color: "#475569" }}>{data.caseStudy.solution}</p>
                                </div>
                            </div>
                            
                            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", flex: "1 1 300px", justifyContent: "center" }}>
                                {data.caseStudy.metrics.map((metric: any, i: number) => (
                                    <div key={i} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "1.5rem", borderRadius: "16px", display: "flex", alignItems: "center", gap: "1.5rem" }}>
                                        <div style={{ fontSize: "2rem", fontWeight: 800, color: "#0ea5e9" }}>{metric.value}</div>
                                        <div style={{ color: "#64748b", fontWeight: 500 }}>{metric.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* FAQs */}
                {found && data.faqs && (
                    <div>
                        <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f1729", marginBottom: "2rem", textAlign: "center" }}>Frequently Asked Questions</h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "800px", margin: "0 auto" }}>
                            {data.faqs.map((faq: any, i: number) => (
                                <div key={i} style={{ background: "white", padding: "1.5rem", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                                    <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0f1729", marginBottom: "0.5rem" }}>{faq.question}</h3>
                                    <p style={{ color: "#64748b", lineHeight: 1.6 }}>{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
            <Footer />
        </div>
    );
}
