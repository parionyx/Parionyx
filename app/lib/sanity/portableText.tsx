import { PortableText as PortableTextComponent } from "@portabletext/react";
import { urlFor } from "./image";

const components = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset) return null;
      return (
        <figure style={{ margin: "2.5rem 0", textAlign: "center" }}>
          <img
            src={urlFor(value).width(800).fit("max").auto("format").url()}
            alt={value.alt || "Parionyx CMS Asset"}
            loading="lazy"
            style={{ maxWidth: "100%", height: "auto", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border-light)" }}
          />
          {value.caption && (
            <figcaption style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", marginTop: "0.75rem" }}>
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    h2: ({ children }: any) => (
      <h2 style={{ fontSize: "1.875rem", fontWeight: 700, color: "var(--color-text-primary)", margin: "2rem 0 1rem", letterSpacing: "-0.02em" }}>
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 style={{ fontSize: "1.5rem", fontWeight: 600, color: "var(--color-text-primary)", margin: "1.75rem 0 0.75rem" }}>
        {children}
      </h3>
    ),
    normal: ({ children }: any) => (
      <p style={{ color: "var(--color-text-muted)", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: "1.5rem" }}>
        {children}
      </p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote style={{ borderLeft: "4px solid var(--color-brand-primary)", paddingLeft: "1.5rem", color: "var(--color-text-primary)", fontStyle: "italic", margin: "2rem 0" }}>
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul style={{ listStyleType: "disc", paddingLeft: "1.5rem", marginBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem", color: "var(--color-text-muted)", fontSize: "1.1rem" }}>
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol style={{ listStyleType: "decimal", paddingLeft: "1.5rem", marginBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem", color: "var(--color-text-muted)", fontSize: "1.1rem" }}>
        {children}
      </ol>
    ),
  },
};

export function PortableText({ value }: { value: any }) {
  if (!value) return null;
  return <PortableTextComponent value={value} components={components} />;
}
