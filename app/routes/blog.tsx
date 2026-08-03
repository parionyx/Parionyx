import type { Route } from "./+types/blog";
import Footer from "../components/Footer";
import { Link, useLoaderData } from "react-router";
import { client } from "../lib/sanity/client";
import { allPostsQuery } from "../lib/sanity/queries";
import { urlFor } from "../lib/sanity/image";

export async function clientLoader() {
  const posts = await client.fetch(allPostsQuery);
  return { posts: posts || [] };
}

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Parionyx Blog | Web Development & AI Automation Insights" },
    { name: "description", content: "Learn how to scale your business with custom websites, AI automation, and CRM systems. Read the latest insights from Parionyx." },
  ];
}

export default function Blog() {
  const { posts } = useLoaderData<typeof clientLoader>();

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#f8fafc" }}>
      <div style={{ flex: 1, padding: "8rem 1.5rem 5rem", maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
        
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, color: "#0f1729", letterSpacing: "-0.03em", marginBottom: "1rem" }}>
            The Parionyx Blog
          </h1>
          <p style={{ fontSize: "1.25rem", color: "#64748b", maxWidth: "700px", margin: "0 auto" }}>
            Strategies, insights, and technical guides on building digital systems that generate revenue.
          </p>
        </div>

        {posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0f1729", marginBottom: "0.5rem" }}>No posts found</h2>
            <p style={{ color: "#64748b" }}>We're currently writing fresh insights. Check back soon!</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "2rem" }}>
            {posts.map((post: any) => (
              <Link 
                key={post.slug}
                to={`/blog/${post.slug}`}
                style={{
                  background: "white",
                  borderRadius: "16px",
                  overflow: "hidden",
                  textDecoration: "none",
                  color: "inherit",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.02)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.2s, box-shadow 0.2s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.02)";
                }}
              >
                {post.featuredImage && (
                  <div style={{ width: "100%", height: "200px", overflow: "hidden", background: "#f1f5f9" }}>
                    <img 
                      src={urlFor(post.featuredImage).width(400).height(200).fit("crop").auto("format").url()} 
                      alt={post.featuredImage.alt}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                )}
                
                <div style={{ padding: "2rem", display: "flex", flexDirection: "column", flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <span style={{ fontSize: "0.875rem", fontWeight: 700, color: "#0ea5e9", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {post.category?.title || "Insights"}
                    </span>
                    <span style={{ fontSize: "0.875rem", color: "#94a3b8" }}>
                      {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                  </div>
                  
                  <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f1729", marginBottom: "1rem", lineHeight: 1.3 }}>
                    {post.title}
                  </h2>
                  <p style={{ color: "#64748b", lineHeight: 1.6, flex: 1 }}>
                    {post.excerpt}
                  </p>
                  
                  <div style={{ marginTop: "2rem", color: "#0ea5e9", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    Read Article &rarr;
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
