import { useEffect, useState } from "react";
import type { Route } from "./+types/home";
import styles from "./home.module.css";
import { Link, useLoaderData } from "react-router";
import { ArrowRight, ChevronDown, CheckCircle2 } from "lucide-react";
import * as Icons from "lucide-react";
import classNames from "classnames";
import ProjectWizard from "../components/ProjectWizard";
import Footer from "../components/Footer";
import { client } from "../lib/sanity/client";
import { homepageQuery, allServicesQuery, allFaqsQuery, allTestimonialsQuery, globalSettingsQuery } from "../lib/sanity/queries";
import { mapSeoMetadata } from "../lib/sanity/seo";

const WhatsAppCustomIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 48 48" y="0px" x="0px" xmlns="http://www.w3.org/2000/svg" width="24" height="24" {...props}>
    <path d="M4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98c-0.001,0,0,0,0,0h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303z" fill="#fff"></path>
    <path d="M4.868,43.803c-0.132,0-0.26-0.052-0.355-0.148c-0.125-0.127-0.174-0.312-0.127-0.483l2.639-9.636c-1.636-2.906-2.499-6.206-2.497-9.556C4.532,13.238,13.273,4.5,24.014,4.5c5.21,0.002,10.105,2.031,13.784,5.713c3.679,3.683,5.704,8.577,5.702,13.781c-0.004,10.741-8.746,19.48-19.486,19.48c-3.189-0.001-6.344-0.788-9.144-2.277l-9.875,2.589C4.953,43.798,4.911,43.803,4.868,43.803z" fill="#fff"></path>
    <path d="M24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,4C24.014,4,24.014,4,24.014,4C12.998,4,4.032,12.962,4.027,23.979c-0.001,3.367,0.849,6.685,2.461,9.622l-2.585,9.439c-0.094,0.345,0.002,0.713,0.254,0.967c0.19,0.192,0.447,0.297,0.711,0.297c0.085,0,0.17-0.011,0.254-0.033l9.687-2.54c2.828,1.468,5.998,2.243,9.197,2.244c11.024,0,19.99-8.963,19.995-19.98c0.002-5.339-2.075-10.359-5.848-14.135C34.378,6.083,29.357,4.002,24.014,4L24.014,4z" fill="#cfd8dc"></path>
    <path d="M35.176,12.832c-2.98-2.982-6.941-4.625-11.157-4.626c-8.704,0-15.783,7.076-15.787,15.774c-0.001,2.981,0.833,5.883,2.413,8.396l0.376,0.597l-1.595,5.821l5.973-1.566l0.577,0.342c2.422,1.438,5.2,2.198,8.032,2.199h0.006c8.698,0,15.777-7.077,15.78-15.776C39.795,19.778,38.156,15.814,35.176,12.832z" fill="#0ea5e9"></path>
    <path clipRule="evenodd" d="M19.268,16.045c-0.355-0.79-0.729-0.806-1.068-0.82c-0.277-0.012-0.593-0.011-0.909-0.011c-0.316,0-0.83,0.119-1.265,0.594c-0.435,0.475-1.661,1.622-1.661,3.956c0,2.334,1.7,4.59,1.937,4.906c0.237,0.316,3.282,5.259,8.104,7.161c4.007,1.58,4.823,1.266,5.693,1.187c0.87-0.079,2.807-1.147,3.202-2.255c0.395-1.108,0.395-2.057,0.277-2.255c-0.119-0.198-0.435-0.316-0.909-0.554s-2.807-1.385-3.242-1.543c-0.435-0.158-0.751-0.237-1.068,0.238c-0.316,0.474-1.225,1.543-1.502,1.859c-0.277,0.317-0.554,0.357-1.028,0.119c-0.474-0.238-2.002-0.738-3.815-2.354c-1.41-1.257-2.362-2.81-2.639-3.285c-0.277-0.474-0.03-0.731,0.208-0.968c0.213-0.213,0.474-0.554,0.712-0.831c0.237-0.277,0.316-0.475,0.474-0.791c0.158-0.317,0.079-0.594-0.04-0.831C20.612,19.329,19.69,16.983,19.268,16.045z" fillRule="evenodd" fill="#fff"></path>
  </svg>
);

export async function clientLoader() {
  const [pageData, services, faqs, settings] = await Promise.all([
    client.fetch(homepageQuery),
    client.fetch(allServicesQuery),
    client.fetch(allFaqsQuery),
    client.fetch(globalSettingsQuery),
  ]);

  if (!pageData || !settings) {
    throw new Response("Homepage configurations not found in CMS", { status: 404 });
  }

  return { pageData, services: services || [], faqs: faqs || [], settings };
}

export function meta({ data }: Route.MetaArgs) {
  const pageData = data?.pageData;
  if (!pageData) return [{ title: "Homepage | Parionyx" }];
  
  return mapSeoMetadata(pageData.seo, {
    title: "Website Development & AI Automation Company Gurgaon | Parionyx",
    description: "Parionyx Tech Solutions helps businesses establish their digital presence, automate operations, and scale faster with AI, custom CRM, websites, and branding.",
  });
}

const getServiceIcon = (iconName?: string) => {
  if (!iconName) return Icons.Globe;
  const IconComponent = (Icons as any)[iconName];
  return IconComponent || Icons.Globe;
};

export default function Home() {
  const { pageData, services, faqs, settings } = useLoaderData<typeof clientLoader>();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const { hero, process } = pageData;

  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -100px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.fadeInVisible);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll(`.${styles.animateOnScroll}`);
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.page}>
      
      <ProjectWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />

      {/* Hero Section */}
      <section id="hero" className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.heroCard}>
            <div className={styles.heroEyebrow}>● AI + Digital Transformation Company</div>
            <h1 className={styles.heroHeadline} style={{ textTransform: 'none' }}>
              {hero?.heading || "Your Technology Partner"}
            </h1>
            <p className={styles.heroBody}>
              {hero?.subheading || "Parionyx Tech Solutions helps businesses establish, automate, and scale."}
            </p>
            <div className={styles.heroCtaGroup}>
              <Link
                to={hero?.cta?.url || "/schedule"}
                className={styles.heroCtaPrimary}
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
                  border: 'none',
                  color: '#ffffff',
                  boxShadow: '0 4px 20px rgba(14, 165, 233, 0.4)',
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '9999px',
                }}
              >
                <span style={{ position: 'relative', zIndex: 1, fontWeight: 700 }}>
                  {hero?.cta?.label || "Book Free Consultation"}
                </span>
              </Link>
              {settings.whatsapp && (
                <a
                  href={`https://wa.me/${settings.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsAppCustomButton}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#94a3b8'
                  }}
                >
                  WhatsApp Us
                  <WhatsAppCustomIcon />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      {services.length > 0 && (
        <section className={classNames(styles.services, styles.animateOnScroll)}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Digital Solutions for Every Stage</h2>
              <p className={styles.sectionSubtitle}>
                From launching your first website to automating enterprise operations with AI.
              </p>
            </div>
            <div className={styles.grid}>
              {services.map((service: any, index: number) => {
                const IconComp = getServiceIcon(service.icon);
                return (
                  <div key={index} className={styles.serviceCard}>
                    <div className={styles.serviceIconWrapper}>
                      <IconComp className={styles.serviceIcon} />
                    </div>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceDescription}>{service.description}</p>
                    <Link to={`/services/${service.slug}`} className={styles.serviceLink}>
                      Learn more <ArrowRight size={16} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Parionyx */}
      <section className={classNames(styles.benefits, styles.animateOnScroll)} style={{ background: 'white' }}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Why Choose Parionyx?</h2>
            <p className={styles.sectionSubtitle}>
              We don't just write code. We engineer business systems that generate revenue.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { title: "Modern Technology", desc: "Next.js, React, and modern tech stacks for speed and scalability." },
              { title: "AI Powered Solutions", desc: "We integrate practical AI to save time and reduce manual labor." },
              { title: "Transparent Pricing", desc: "No hidden fees. You know exactly what you pay for." },
              { title: "Fast Delivery", desc: "We launch faster than traditional agencies without compromising quality." },
              { title: "Dedicated Support", desc: "Direct communication channels with the engineers building your product." },
              { title: "Business Focused", desc: "Everything we build is designed to increase your bottom line." }
            ].map((benefit, i) => (
              <div key={i} style={{ padding: '2rem', background: '#f8fafc', borderRadius: '16px' }}>
                <CheckCircle2 size={24} style={{ color: '#0ea5e9', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: '#0f1729' }}>{benefit.title}</h3>
                <p style={{ color: '#64748b' }}>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The 5-Step Process */}
      {process && process.steps && (
        <section className={classNames(styles.process, styles.animateOnScroll)}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>{process.title || "Our Execution Process"}</h2>
              <p className={styles.sectionSubtitle}>{process.description || "5 simple steps from idea to launch."}</p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
              {process.steps.map((step: any, i: number) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'white', padding: '1.5rem 2rem', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#f0f9ff', color: '#0ea5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
                    {step.number || (i + 1)}
                  </div>
                  <div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f1729' }}>{step.title}</div>
                    {step.description && <div style={{ color: '#64748b', fontSize: '0.95rem', marginTop: '0.25rem' }}>{step.description}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {faqs.length > 0 && (
        <section className={classNames(styles.faq, styles.animateOnScroll)}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            </div>
            <div className={styles.faqList}>
              {faqs.map((item: any, index: number) => (
                <div
                  key={index}
                  className={classNames(styles.faqItem, openFaqIndex === index && styles.faqOpen)}
                >
                  <button
                    className={styles.faqTrigger}
                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  >
                    <span className={styles.faqQuestion}>{item.question}</span>
                    <ChevronDown className={styles.faqIcon} />
                  </button>
                  <div className={styles.faqContent}>
                    <p className={styles.faqAnswer}>{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
