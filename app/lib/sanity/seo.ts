export interface SeoPayload {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: {
    asset?: {
      url?: string;
    };
  };
  twitterCard?: string;
  robots?: string;
}

export function mapSeoMetadata(seo?: SeoPayload, defaultSeo?: SeoPayload) {
  const title = seo?.title || defaultSeo?.title || "Parionyx Tech Solutions | AI & Digital Transformation";
  const description = seo?.description || defaultSeo?.description || "Parionyx helps B2B and enterprise businesses establish, automate, and scale with custom websites, AI workflows, and CRM systems.";
  const robots = seo?.robots || defaultSeo?.robots || "index, follow";
  
  const metaTags: any[] = [
    { title },
    { name: "description", content: description },
    { name: "robots", content: robots },
  ];

  // Canonical
  const canonical = seo?.canonicalUrl || defaultSeo?.canonicalUrl;
  if (canonical) {
    metaTags.push({ name: "canonical", content: canonical });
  }

  // Open Graph
  const ogTitle = seo?.ogTitle || defaultSeo?.ogTitle || title;
  const ogDescription = seo?.ogDescription || defaultSeo?.ogDescription || description;
  metaTags.push({ property: "og:title", content: ogTitle });
  metaTags.push({ property: "og:description", content: ogDescription });

  const ogImageUrl = seo?.ogImage?.asset?.url || defaultSeo?.ogImage?.asset?.url;
  if (ogImageUrl) {
    metaTags.push({ property: "og:image", content: ogImageUrl });
  }

  // Twitter
  const twitterCard = seo?.twitterCard || defaultSeo?.twitterCard || "summary_large_image";
  metaTags.push({ name: "twitter:card", content: twitterCard });
  metaTags.push({ name: "twitter:title", content: ogTitle });
  metaTags.push({ name: "twitter:description", content: ogDescription });
  if (ogImageUrl) {
    metaTags.push({ name: "twitter:image", content: ogImageUrl });
  }

  return metaTags;
}
