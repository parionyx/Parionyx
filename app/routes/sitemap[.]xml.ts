import type { LoaderFunctionArgs } from "react-router";

export const loader = ({ request }: LoaderFunctionArgs) => {
    const domain = "https://parionyx.com"; // Production Domain

    // List of all static routes
    const routes = [
        { path: "/", changefreq: "weekly", priority: "1.0" },
        { path: "/about", changefreq: "monthly", priority: "0.8" },
        { path: "/contact", changefreq: "monthly", priority: "0.8" },
        { path: "/faq", changefreq: "monthly", priority: "0.7" },
        { path: "/pricing", changefreq: "weekly", priority: "0.9" },
        { path: "/work", changefreq: "monthly", priority: "0.8" },
        { path: "/blog", changefreq: "daily", priority: "0.8" },
        { path: "/schedule", changefreq: "monthly", priority: "0.9" },
        { path: "/terms", changefreq: "yearly", priority: "0.4" },
        { path: "/privacy", changefreq: "yearly", priority: "0.4" },
        { path: "/services/website-development", changefreq: "monthly", priority: "0.9" },
        { path: "/services/landing-page-development", changefreq: "monthly", priority: "0.9" },
        { path: "/services/branding", changefreq: "monthly", priority: "0.9" },
        { path: "/services/google-business-profile", changefreq: "monthly", priority: "0.9" },
        { path: "/services/ai-automation", changefreq: "monthly", priority: "0.9" },
        { path: "/services/whatsapp-automation", changefreq: "monthly", priority: "0.9" },
        { path: "/services/custom-crm", changefreq: "monthly", priority: "0.9" },
    ];

    const content = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
            .map(
                (route) => `
    <url>
      <loc>${domain}${route.path}</loc>
      <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
      <changefreq>${route.changefreq}</changefreq>
      <priority>${route.priority}</priority>
    </url>
  `
            )
            .join("")}
</urlset>
`;

    return new Response(content, {
        status: 200,
        headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
        },
    });
};
