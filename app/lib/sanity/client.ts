import { createClient } from "@sanity/client";

const projectId = process.env.SANITY_PROJECT_ID || "y8h7k7p6";
const dataset = process.env.SANITY_DATASET || "production";

export const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-08-03",
  useCdn: process.env.NODE_ENV === "production",
});
