import type { LoaderFunctionArgs } from "react-router";

export const loader = ({ request }: LoaderFunctionArgs) => {
    const domain = "https://parionyx.com"; // Production Domain

    // List of all static routes
    const routes = [
        { path: "/", changefreq: "weekly", priority: "1.0" },
        { path: "/contact", changefreq: "monthly", priority: "0.8" },
        // Add more routes here as the site grows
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
