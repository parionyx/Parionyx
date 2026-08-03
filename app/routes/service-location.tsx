import type { Route } from "./+types/service-location";
import { Link } from "react-router";
import Footer from "../components/Footer";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";

const formatSlug = (slug: string) => {
    return slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
    const locationSlug = params.location || "";
    
    // In production, we'd fetch from a CMS or DB. Here we load our JSON dynamically.
    try {
        // We use a relative import or try/catch to load the JSON
        const locationData = await import(`../data/locations/${locationSlug}.json`);
        return { data: locationData.default, found: true };
    } catch (error) {
        // Fallback to generic template if location JSON doesn't exist
        return { data: null, found: false };
    }
}

export function meta({ params, data }: Route.MetaArgs) {
    const serviceName = formatSlug(params.service || "");
    const locationName = formatSlug(params.location || "");
    
    return [
        { title: `${serviceName} Company in ${locationName} | Parionyx` },
        { name: "description", content: data?.found && data?.data?.hero?.subheadline 
            ? data.data.hero.subheadline 
            : `Looking for the best ${serviceName.toLowerCase()} company in ${locationName}? Parionyx Tech Solutions delivers high-performance digital services tailored for local businesses.` },
        { name: "keywords", content: `${serviceName} ${locationName}, ${serviceName} Company ${locationName}, Best ${serviceName} in ${locationName}` }
    ];
}

export default function ServiceLocation({ loaderData, params }: Route.ComponentProps) {
    const serviceName = formatSlug(params.service || "");
    const locationName = formatSlug(params.location || "");
    const { data, found } = loaderData;

    return (
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#f8fafc" }}>
            
            {/* Schema Injection */}
            {found && data.coordinates && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "LocalBusiness",
                            "name": `Parionyx Tech Solutions ${locationName}`,
                            "image": "https://parionyx.com/parionyx-logo.png",
                            "description": `${serviceName} Company in ${locationName}`,
                            "address": {
                                "@type": "PostalAddress",
                                "addressLocality": locationName,
                                "addressCountry": "IN"
                            },
                            "geo": {
                                "@type": "GeoCoordinates",
                                "latitude": data.coordinates.latitude,
                                "longitude": data.coordinates.longitude
                            }
                        })
                    }}
                />
            )}

            <div style={{ flex: 1, padding: "8rem 1.5rem 5rem", maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
                
                {/* Hero Section */}
                <div style={{ textAlign: "center", marginBottom: "5rem" }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", background: "#f0f9ff", color: "#0ea5e9", borderRadius: "99px", fontSize: "0.875rem", fontWeight: 700, marginBottom: "1.5rem" }}>
                        <MapPin size={16} /> Local Service Area
                    </div>
                    
                    <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, color: "#0f1729", letterSpacing: "-0.03em", marginBottom: "1.5rem", textTransform: 'capitalize' }}>
                        {found ? data.hero.headline : `${serviceName} Company in ${locationName}`}
                    </h1>
                    
                    <p style={{ fontSize: "1.25rem", color: "#64748b", maxWidth: "800px", margin: "0 auto", lineHeight: 1.6 }}>
                        {found ? data.hero.subheadline : `We build robust digital solutions designed to help businesses in ${locationName} dominate their local market.`}
                    </p>
                    
                    <div style={{ marginTop: "2rem" }}>
                        <Link to="/schedule" style={{ display: "inline-block", background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: "white", padding: "1rem 2.5rem", borderRadius: "99px", fontWeight: 700, textDecoration: "none", boxShadow: "0 10px 25px rgba(14,165,233,0.3)" }}>
                            Book a Free Consultation
                        </Link>
                    </div>
                </div>

                {/* Local Context Section */}
                {found && data.localContext && (
                    <div style={{ background: "white", padding: "4rem", borderRadius: "24px", marginBottom: "4rem", border: "1px solid #e2e8f0", boxShadow: "0 10px 40px rgba(0,0,0,0.02)" }}>
                        <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f1729", marginBottom: "1.5rem" }}>{data.localContext.title}</h2>
                        <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.7, marginBottom: "2rem" }}>{data.localContext.description}</p>
                        
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                            {data.localContext.hubs.map((hub: string) => (
                                <span key={hub} style={{ background: "#f1f5f9", color: "#475569", padding: "0.5rem 1rem", borderRadius: "8px", fontSize: "0.9rem", fontWeight: 600 }}>
                                    Serving {hub}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Local Case Study */}
                {found && data.caseStudy && (
                    <div style={{ marginBottom: "5rem" }}>
                        <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f1729", marginBottom: "2rem", textAlign: "center" }}>Local Success Story</h2>
                        
                        <div style={{ background: "linear-gradient(135deg, #0f1729, #1e293b)", color: "white", padding: "3rem", borderRadius: "24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem" }}>
                            <div>
                                <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem" }}>{data.caseStudy.client}</h3>
                                <div style={{ marginBottom: "1.5rem" }}>
                                    <strong style={{ color: "#38bdf8", display: "block", marginBottom: "0.5rem" }}>The Problem</strong>
                                    <p style={{ color: "#cbd5e1" }}>{data.caseStudy.problem}</p>
                                </div>
                                <div>
                                    <strong style={{ color: "#38bdf8", display: "block", marginBottom: "0.5rem" }}>Our Solution</strong>
                                    <p style={{ color: "#cbd5e1" }}>{data.caseStudy.solution}</p>
                                </div>
                            </div>
                            
                            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", justifyContent: "center" }}>
                                {data.caseStudy.metrics.map((metric: any, i: number) => (
                                    <div key={i} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", padding: "1.5rem", borderRadius: "16px" }}>
                                        <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "#38bdf8" }}>{metric.value}</div>
                                        <div style={{ color: "#cbd5e1" }}>{metric.label}</div>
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
