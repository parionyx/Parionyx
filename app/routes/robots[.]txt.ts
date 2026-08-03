import type { LoaderFunctionArgs } from "react-router";

export const loader = ({ request }: LoaderFunctionArgs) => {
    const domain = "https://parionyx.com";

    const content = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/*

Sitemap: ${domain}/sitemap.xml
`;

    return new Response(content, {
        status: 200,
        headers: {
            "Content-Type": "text/plain",
            "Cache-Control": "public, max-age=86400",
        },
    });
};
