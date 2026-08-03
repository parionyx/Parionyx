import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("terms", "routes/terms.tsx"),
  route("faq", "routes/faq.tsx"),
  route("contact", "routes/contact.tsx"),
  route("pricing", "routes/pricing.tsx"),
  route("blog", "routes/blog.tsx"),
  route("work", "routes/work.tsx"),
  route("schedule", "routes/schedule.tsx"),
  route("services/:slug", "routes/service-detail.tsx"),
  route("services/:service/:location", "routes/service-location.tsx"),
  route("industry/:industry", "routes/industry.tsx"),
  route("blog/:slug", "routes/blog-post.tsx"),
  route("admin/*", "routes/admin.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
