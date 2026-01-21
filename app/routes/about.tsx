import type { Route } from "./+types/about";
import styles from "./about.module.css";
import { Target, Users, Award, Zap } from "lucide-react";
import { Link } from "react-router";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "About Us - Parionyx Tech Solutions" },
    {
      name: "description",
      content:
        "Learn about Parionyx Tech Solutions, our mission, values, and the team driving innovation in AI and automation.",
    },
  ];
}

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Innovation First",
      description: "Pushing boundaries with cutting-edge AI and automation technologies.",
    },
    {
      icon: Users,
      title: "Client-Centric",
      description: "Building solutions tailored to your unique business challenges.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Delivering world-class quality in every project we undertake.",
    },
    {
      icon: Zap,
      title: "Speed & Agility",
      description: "Rapid deployment without compromising on quality or security.",
    },
  ];

  const team = [
    {
      name: "Aarzoo Panwar",
      role: "Founder & CEO",
      image: "/aarzoo-panwar.jpg",
    },
    {
      name: "Priya Patel",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    },
    {
      name: "Amit Kumar",
      role: "Head of AI",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    },
    {
      name: "Neha Singh",
      role: "Lead Designer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    },
  ];

  return (
    <div className={styles.page}>


      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>About Parionyx</h1>
          <p className={styles.subtitle}>Building the Future of Business Automation</p>
        </div>
      </section>

      <section className={styles.story}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Story</h2>
          <div className={styles.storyContent}>
            <p>
              Founded in 2026, Parionyx Tech Solutions emerged with a singular vision: to democratize enterprise-grade
              AI and automation for businesses of all sizes. Based in the tech hub of Gurugram, we&apos;ve grown from a
              small team of passionate engineers to a full-service digital transformation partner.
            </p>
            <p>
              Today, we serve clients across the globe, delivering cutting-edge solutions in AI calling agents, custom
              software development, CRM systems, and business automation. Our work has generated over $1 billions in
              value for our clients, with 100+ automation systems running in production.
            </p>
            <p>
              We believe technology should empower, not complicate. That's why every solution we build is designed with
              the end user in mind—intuitive, powerful, and built to scale.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.values}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Values</h2>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <div key={index} className={styles.valueCard}>
                <value.icon className={styles.valueIcon} />
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDescription}>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.team}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Meet Our Team</h2>
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <img src={member.image} alt={member.name} className={styles.teamImage} />
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.teamRole}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.location}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Location</h2>
          <div className={styles.locationCard}>
            <p className={styles.address}>
              <strong>Parionyx Tech Solutions</strong>
              <br />
              Sector 48, Gurugram
              <br />
              Haryana, India
            </p>
            <p className={styles.contact}>
              Email: <a href="mailto:parionyx@gmail.com">parionyx@gmail.com</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
