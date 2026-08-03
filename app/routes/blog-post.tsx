import type { Route } from "./+types/blog-post";
import { Link, useLoaderData } from "react-router";
import Footer from "../components/Footer";
import { ArrowLeft } from "lucide-react";
import { client } from "../lib/sanity/client";
import { postBySlugQuery } from "../lib/sanity/queries";
import { urlFor } from "../lib/sanity/image";
import { PortableText } from "../lib/sanity/portableText";
import { mapSeoMetadata } from "../lib/sanity/seo";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const slug = params.slug || "";
  const post = await client.fetch(postBySlugQuery, { slug });
  
  if (!post) {
    throw new Response("Blog Post Not Found", { status: 404 });
  }
  
  return { post };
}

export function meta({ data }: Route.MetaArgs) {
  const post = data?.post;
  if (!post) return [{ title: "Post Not Found | Parionyx Blog" }];
  
  return mapSeoMetadata(post.seo, {
    title: `${post.title} | Parionyx Blog`,
    description: post.excerpt,
  });
}

export default function BlogPost() {
  const { post } = useLoaderData<typeof clientLoader>();

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "white" }}>
      <div style={{ flex: 1, padding: "8rem 1.5rem 5rem", maxWidth: "800px", margin: "0 auto", width: "100%" }}>
        
        <Link to="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "#64748b", textDecoration: "none", fontWeight: 600, marginBottom: "3rem" }}>
          <ArrowLeft size={16} /> Back to Blog
        </Link>
        
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ display: "inline-block", padding: "0.25rem 0.75rem", background: "#f0f9ff", color: "#0ea5e9", borderRadius: "99px", fontSize: "0.875rem", fontWeight: 700, marginBottom: "1.5rem" }}>
            {post.category?.title || "Insights"}
          </div>
          
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 800, color: "#0f1729", lineHeight: 1.2, marginBottom: "1.5rem" }}>
            {post.title}
          </h1>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem", color: "#94a3b8", fontSize: "0.95rem" }}>
            {post.author && (
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                {post.author.photo && (
                  <img 
                    src={urlFor(post.author.photo).width(32).height(32).fit("crop").auto("format").url()} 
                    alt={post.author.name}
                    style={{ width: "32px", height: "32px", borderRadius: "50%" }}
                  />
                )}
                <span style={{ fontWeight: 600, color: "#475569" }}>{post.author.name}</span>
              </div>
            )}
            <span>•</span>
            <span>{new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
            <span>•</span>
            <span>{post.readingTime} min read</span>
          </div>
        </div>

        {post.featuredImage && (
          <div style={{ width: "100%", height: "400px", overflow: "hidden", borderRadius: "16px", marginBottom: "3rem", background: "#f1f5f9" }}>
            <img 
              src={urlFor(post.featuredImage).width(800).height(400).fit("crop").auto("format").url()} 
              alt={post.featuredImage.alt}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        )}

        <div style={{ height: "1px", background: "#e2e8f0", margin: "2rem 0" }} />

        <div style={{ color: "#475569", fontSize: "1.1rem", lineHeight: 1.8 }}>
          <PortableText value={post.body} />
        </div>
      </div>
      <Footer />
    </div>
  );
}
