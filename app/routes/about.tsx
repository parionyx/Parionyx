import type { Route } from "./+types/about";
import styles from "./about.module.css";
import { Target, Users, Award, Zap } from "lucide-react";
import { Link, useLoaderData } from "react-router";
import Footer from "../components/Footer";
import { client } from "../lib/sanity/client";
import { aboutPageQuery } from "../lib/sanity/queries";
import { urlFor } from "../lib/sanity/image";
import { PortableText } from "../lib/sanity/portableText";
import { mapSeoMetadata } from "../lib/sanity/seo";

export async function clientLoader() {
  const pageData = await client.fetch(aboutPageQuery);
  
  if (!pageData) {
    throw new Response("About Page Not Found in CMS", { status: 404 });
  }
  
  return { pageData };
}

export function meta({ data }: Route.MetaArgs) {
  const pageData = data?.pageData;
  if (!pageData) return [{ title: "About Us | Parionyx" }];
  
  return mapSeoMetadata(pageData.seo, {
    title: "About Us - Parionyx Tech Solutions",
    description: "Learn about Parionyx Tech Solutions, our mission, values, and the team driving innovation in AI and automation.",
  });
}

const getIcon = (index: number) => {
  const icons = [Target, Users, Award, Zap];
  return icons[index % icons.length];
};

export default function About() {
  const { pageData } = useLoaderData<typeof clientLoader>();
  const { hero, narrative, values, team } = pageData;

  return (
    <div className={styles.page}>
      
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>{hero?.heading || "About Parionyx"}</h1>
          <p className={styles.subtitle}>{hero?.subheading || "Building the Future of Business Automation"}</p>
        </div>
      </section>

      {narrative && (
        <section className={styles.story}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>{narrative.title || "Our Story"}</h2>
            <div className={styles.storyContent} style={{ color: "var(--color-text-muted)", fontSize: "1.1rem", lineHeight: 1.8 }}>
              <PortableText value={narrative.body} />
            </div>
          </div>
        </section>
      )}

      {values && values.length > 0 && (
        <section className={styles.values}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Our Core Values</h2>
            <div className={styles.valuesGrid}>
              {values.map((val: any, index: number) => {
                const IconComponent = getIcon(index);
                return (
                  <div key={index} className={styles.valueCard}>
                    <div className={styles.iconWrapper}>
                      <IconComponent className={styles.valueIcon} />
                    </div>
                    <h3 className={styles.valueTitle}>{val.title}</h3>
                    <p className={styles.valueDescription}>{val.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {team && team.length > 0 && (
        <section className={styles.team}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Meet the Team</h2>
            <div className={styles.teamGrid}>
              {team.map((member: any, index: number) => (
                <div key={index} className={styles.teamCard}>
                  <div className={styles.imageWrapper}>
                    {member.image ? (
                      <img 
                        src={urlFor(member.image).width(300).height(300).fit("crop").auto("format").url()} 
                        alt={member.image.alt || member.name} 
                        className={member.image.alt ? styles.teamImage : ""} 
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : (
                      <div style={{ width: "100%", height: "100%", background: "#e2e8f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ fontSize: "2rem", fontWeight: 700, color: "#94a3b8" }}>{member.name.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <p className={styles.memberRole}>{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={styles.cta}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>Ready to transform your business?</h2>
          <p className={styles.ctaText}>Let's discuss how we can build custom digital systems tailored for your operations.</p>
          <Link to="/contact" className={styles.ctaButton}>Get in Touch</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
