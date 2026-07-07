import { useEffect, useState } from "react";
import type { Route } from "./+types/home";
import styles from "./home.module.css";
import {
  ArrowRight,
  Plus,
  Minus,
  Sparkles,
  Bot,
  ShieldCheck,
  BarChart3,
  MessageCircleMore,
  Zap,
  Play,
  Rocket,
  Workflow,
  Smartphone,
  BadgeCheck,
} from "lucide-react";
import classNames from "classnames";

const WhatsAppCustomIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 48 48"
    y="0px"
    x="0px"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    {...props}
  >
    <path d="M4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98c-0.001,0,0,0,0,0h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303z" fill="#fff"></path>
    <path d="M4.868,43.803c-0.132,0-0.26-0.052-0.355-0.148c-0.125-0.127-0.174-0.312-0.127-0.483l2.639-9.636c-1.636-2.906-2.499-6.206-2.497-9.556C4.532,13.238,13.273,4.5,24.014,4.5c5.21,0.002,10.105,2.031,13.784,5.713c3.679,3.683,5.704,8.577,5.702,13.781c-0.004,10.741-8.746,19.48-19.486,19.48c-3.189-0.001-6.344-0.788-9.144-2.277l-9.875,2.589C4.953,43.798,4.911,43.803,4.868,43.803z" fill="#fff"></path>
    <path d="M24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,4C24.014,4,24.014,4,24.014,4C12.998,4,4.032,12.962,4.027,23.979c-0.001,3.367,0.849,6.685,2.461,9.622l-2.585,9.439c-0.094,0.345,0.002,0.713,0.254,0.967c0.19,0.192,0.447,0.297,0.711,0.297c0.085,0,0.17-0.011,0.254-0.033l9.687-2.54c2.828,1.468,5.998,2.243,9.197,2.244c11.024,0,19.99-8.963,19.995-19.98c0.002-5.339-2.075-10.359-5.848-14.135C34.378,6.083,29.357,4.002,24.014,4L24.014,4z" fill="#cfd8dc"></path>
    <path d="M35.176,12.832c-2.98-2.982-6.941-4.625-11.157-4.626c-8.704,0-15.783,7.076-15.787,15.774c-0.001,2.981,0.833,5.883,2.413,8.396l0.376,0.597l-1.595,5.821l5.973-1.566l0.577,0.342c2.422,1.438,5.2,2.198,8.032,2.199h0.006c8.698,0,15.777-7.077,15.78-15.776C39.795,19.778,38.156,15.814,35.176,12.832z" fill="#0ea5e9"></path>
    <path clipRule="evenodd" d="M19.268,16.045c-0.355-0.79-0.729-0.806-1.068-0.82c-0.277-0.012-0.593-0.011-0.909-0.011c-0.316,0-0.83,0.119-1.265,0.594c-0.435,0.475-1.661,1.622-1.661,3.956c0,2.334,1.7,4.59,1.937,4.906c0.237,0.316,3.282,5.259,8.104,7.161c4.007,1.58,4.823,1.266,5.693,1.187c0.87-0.079,2.807-1.147,3.202-2.255c0.395-1.108,0.395-2.057,0.277-2.255c-0.119-0.198-0.435-0.316-0.909-0.554s-2.807-1.385-3.242-1.543c-0.435-0.158-0.751-0.237-1.068,0.238c-0.316,0.474-1.225,1.543-1.502,1.859c-0.277,0.317-0.554,0.357-1.028,0.119c-0.474-0.238-2.002-0.738-3.815-2.354c-1.41-1.257-2.362-2.81-2.639-3.285c-0.277-0.474-0.03-0.731,0.208-0.968c0.213-0.213,0.474-0.554,0.712-0.831c0.237-0.277,0.316-0.475,0.474-0.791c0.158-0.317,0.079-0.594-0.04-0.831C20.612,19.329,19.69,16.983,19.268,16.045z" fillRule="evenodd" fill="#fff"></path>
  </svg>
);

import { Link } from "react-router";
import { services, capabilities, howWeWork, faq, achievements, testimonials, techStack } from "../data/content";
import ROICalculator from "../components/ROICalculator";
import ProjectWizard from "../components/ProjectWizard";
import Footer from "../components/Footer";

export function meta({ }: Route.MetaArgs) {
  const title = "Parionyx Tech Solutions - AI That Actually Works";
  const description = "We design real AI systems, software, and automation that run business operations. Beyond hype, into reality.";
  const image = "/parionyx-og-image.jpg";

  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { property: "og:url", content: "https://parionyx.com" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.fadeInVisible);
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll(`.${styles.animateOnScroll}`);
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 100; // Approximate nav height + padding
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const launchFeatures = [
    "AI CRM",
    "Lead Capture",
    "Shared Inbox",
    "Automation",
    "AI Agent",
    "Analytics",
    "Pipeline",
    "Mobile App",
    "Meta API",
  ];

  const whyBuiltPoints = [
    "Scattered leads",
    "Personal WhatsApp numbers",
    "Manual follow-ups",
    "Poor visibility",
    "Missed bookings",
  ];

  const oneXDifferentiators = [
    {
      title: "AI-powered CRM",
      description: "Turn every lead into a guided next step with AI-led qualification and prioritization.",
      icon: Sparkles,
    },
    {
      title: "Shared Team Inbox",
      description: "Centralize sales conversations, WhatsApp threads, and deal updates in one place.",
      icon: MessageCircleMore,
    },
    {
      title: "Visual Sales Pipeline",
      description: "Track the entire journey from inquiry to booking with clarity and momentum.",
      icon: Workflow,
    },
    {
      title: "Automation Builder",
      description: "Create no-code workflows that trigger follow-ups, alerts, and handoffs instantly.",
      icon: Zap,
    },
    {
      title: "AI Lead Qualification",
      description: "Grade incoming prospects automatically so high-intent deals never slip through.",
      icon: BadgeCheck,
    },
    {
      title: "WhatsApp Broadcast",
      description: "Launch campaigns, updates, and reminders with a premium communication layer.",
      icon: Bot,
    },
    {
      title: "Marketing Analytics",
      description: "Measure ROI, campaign performance, and team velocity from one live dashboard.",
      icon: BarChart3,
    },
    {
      title: "Enterprise Security",
      description: "Protect client data with secure collaboration standards and controlled access.",
      icon: ShieldCheck,
    },
    {
      title: "Mobile Apps",
      description: "Stay connected on the move with purpose-built mobile experiences for your team.",
      icon: Smartphone,
    },
    {
      title: "Official Meta API",
      description: "Connect directly with WhatsApp business workflows using the official Meta stack.",
      icon: Bot,
    },
  ];

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faq.map(item => ({
              "@type": "Question",
              "name": item.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
              }
            }))
          }),
        }}
      />
      <ProjectWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />

      {/* Hero Section */}
      <section id="hero" className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.heroCard}>
            <div className={styles.heroEyebrow}>● AI-Powered Reality</div>
            <h1 className={styles.heroHeadline} style={{ textTransform: 'none' }}>
              AI  That  Actually  Works
              <br />
              for  Your  Business
              <br />
              <span className={styles.heroGradient}>Beyond Hype, Into Reality.</span>
            </h1>
            <p className={styles.heroBody}>
              Real AI systems, software, and automation for business operations.
            </p>
            <div className={styles.heroCtaGroup}>
              <a
                href="https://wa.me/917678680338"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsAppCustomButton}
              >
                WhatsApp
                <WhatsAppCustomIcon />
              </a>
              <button
                onClick={() => setIsWizardOpen(true)}
                className={styles.heroCtaPrimary}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(14, 165, 233, 0.3)',
                  color: '#0ea5e9',
                  boxShadow: '0 4px 20px rgba(14, 165, 233, 0.1), inset 0 0 20px rgba(14, 165, 233, 0.05)',
                  backdropFilter: 'blur(12px)',
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '9999px',
                }}
              >
                <span style={{ position: 'relative', zIndex: 1 }}> Start Project</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar (Achievements) */}
      <section id="trust" className={styles.trustBar}>
        <div className={styles.trustContent}>
          {achievements.map((item, index) => (
            <div key={index} className={styles.trustItem}>
              <div className={styles.trustIcon}>{item.icon}</div>
              <div className={styles.trustLabel}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* OneX Launch Section */}
      <section id="productLaunch" className={`${styles.launchSection} ${styles.animateOnScroll}`}>
        <div className={styles.launchBackground} aria-hidden="true" />
        <div className={styles.launchShell}>
          <div className={styles.launchHeader}>
            <div className={styles.launchBadge}>
              <Sparkles className={styles.launchBadgeIcon} />
              NEW PRODUCT LAUNCHED
            </div>
            <h2 className={styles.launchTitle}>Meet OneX — Our flagship AI CRM platform for modern real estate teams</h2>
            <p className={styles.launchDescription}>
              Parionyx has officially launched OneX CRM — an AI-powered platform built specifically for real estate businesses.
              It helps teams capture leads, automate follow-ups, manage WhatsApp conversations, track deals, qualify leads
              using AI, and close more sales from one platform.
            </p>

            <div className={styles.launchActions}>
              <a
                href="https://onex.parionyx.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.launchPrimaryButton}
              >
                Explore OneX
                <ArrowRight className={styles.launchActionIcon} />
              </a>
              <a
                href="https://onex.parionyx.in/demo"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.launchSecondaryButton}
              >
                Book Demo
                <Play className={styles.launchActionIcon} />
              </a>
            </div>

            <div className={styles.launchPills}>
              {launchFeatures.map((feature) => (
                <span key={feature} className={styles.launchPill}>
                  {feature}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.launchPreview}>
            <div className={styles.previewCard}>
              <div className={styles.previewTopBar}>
                <div className={styles.previewDots}>
                  <span />
                  <span />
                  <span />
                </div>
                <div className={styles.previewWindowLabel}>OneX CRM</div>
              </div>

              <div className={styles.previewBody}>
                <div className={styles.previewSidebar}>
                  <div className={styles.previewSidebarItem}>Leads</div>
                  <div className={styles.previewSidebarItem}>Pipeline</div>
                  <div className={styles.previewSidebarItem}>Inbox</div>
                  <div className={styles.previewSidebarItem}>Reports</div>
                </div>

                <div className={styles.previewMain}>
                  <div className={styles.previewHeroPanel}>
                    <div>
                      <div className={styles.previewEyebrow}>AI Sales Command Center</div>
                      <h3 className={styles.previewHeroTitle}>From lead capture to booking in one flow.</h3>
                    </div>
                    <div className={styles.previewMetricCard}>
                      <span>+42%</span>
                      <small>Qualified leads</small>
                    </div>
                  </div>

                  <div className={styles.previewGrid}>
                    <div className={styles.previewMiniCard}>
                      <MessageCircleMore className={styles.previewIcon} />
                      <div>
                        <strong>Shared Inbox</strong>
                        <span>WhatsApp + CRM</span>
                      </div>
                    </div>
                    <div className={styles.previewMiniCard}>
                      <BarChart3 className={styles.previewIcon} />
                      <div>
                        <strong>ROI Analytics</strong>
                        <span>Real-time visibility</span>
                      </div>
                    </div>
                    <div className={styles.previewMiniCard}>
                      <Zap className={styles.previewIcon} />
                      <div>
                        <strong>Automation</strong>
                        <span>No-code workflows</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.previewFloatingCardA}>
              <Bot className={styles.previewFloatingIcon} />
              <span>AI Agent</span>
            </div>

            <div className={styles.previewFloatingCardB}>
              <ShieldCheck className={styles.previewFloatingIcon} />
              <span>Enterprise Security</span>
            </div>
          </div>

          <div className={styles.launchTrustRow}>
            <span>Built by Parionyx Tech Solutions</span>
            <span>Designed for high-growth real estate teams</span>
          </div>
        </div>
      </section>

      <section className={`${styles.whySection} ${styles.animateOnScroll}`}>
        <div className={styles.whySectionShell}>
          <div className={styles.whyHeader}>
            <div className={styles.whyEyebrow}>Why We Built OneX</div>
            <h3 className={styles.whyTitle}>Real estate teams deserve one intelligent system for every opportunity.</h3>
            <p className={styles.whyText}>
              Traditional sales motion breaks down when leads are scattered across forms, calls, and personal WhatsApp numbers.
              OneX brings the entire process into one clean and measurable workspace.
            </p>
          </div>

          <div className={styles.whyList}>
            {whyBuiltPoints.map((point) => (
              <div key={point} className={styles.whyItem}>
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.differentSection} ${styles.animateOnScroll}`}>
        <div className={styles.differentShell}>
          <div className={styles.differentHeader}>
            <div className={styles.whyEyebrow}>What Makes OneX Different</div>
            <h3 className={styles.whyTitle}>A premium CRM designed for modern teams that move fast.</h3>
          </div>

          <div className={styles.differentGrid}>
            {oneXDifferentiators.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className={styles.differentCard}>
                  <div className={styles.differentIconWrap}>
                    <Icon className={styles.differentIcon} />
                  </div>
                  <h4 className={styles.differentCardTitle}>{item.title}</h4>
                  <p className={styles.differentCardText}>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${styles.bottomCtaSection} ${styles.animateOnScroll}`}>
        <div className={styles.bottomCtaShell}>
          <div className={styles.bottomCtaContent}>
            <div className={styles.whyEyebrow}>OneX in Action</div>
            <h3 className={styles.bottomCtaTitle}>Ready to see OneX in action?</h3>
            <p className={styles.bottomCtaText}>
              Explore the platform built to help modern real estate businesses capture more leads, automate operations,
              and close deals faster.
            </p>
          </div>

          <div className={styles.bottomCtaActions}>
            <a
              href="https://onex.parionyx.in/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.launchPrimaryButton}
            >
              Explore OneX
              <ArrowRight className={styles.launchActionIcon} />
            </a>
            <a
              href="https://onex.parionyx.in/demo"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.launchSecondaryButton}
            >
              Start Free Trial
              <Rocket className={styles.launchActionIcon} />
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`${styles.services} ${styles.animateOnScroll}`}>
        <div className={styles.servicesContainer}>
          <div className={styles.servicesHeader}>
            <div className={styles.servicesEyebrow}>
              <div className={styles.eyebrowDot}></div>
              What We Create
            </div>
            <h2 className={styles.sectionTitle}>Services That Scale</h2>
            <p className={styles.servicesSubtitle}>
              Exceptional digital experiences powered by AI and innovation
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <div key={index} className={styles.serviceCard} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={styles.serviceCardInner}>
                  {/* Floating icon */}
                  <div className={styles.serviceFloatingIcon}>
                    <service.Icon className={styles.serviceIcon} />
                  </div>

                  {/* Number badge */}
                  <div className={styles.serviceNumber}>0{index + 1}</div>

                  {/* Content */}
                  <div className={styles.serviceContent}>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceDescription}>{service.description}</p>

                    {/* Hover arrow */}
                    <div className={styles.serviceArrow}>
                      <ArrowRight className={styles.arrowIcon} />
                    </div>
                  </div>

                  {/* Animated gradient background */}
                  <div className={styles.serviceGradient}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Tech Stack - The Authority */}
      <section id="techStack" className={`${styles.techStack} ${styles.animateOnScroll}`}>
        <div className={styles.techStackContainer}>
          <h2 className={styles.techStackTitle}>Powered by the Best</h2>
          <p className={styles.techStackSubtitle}>Enterprise-grade technology stack</p>
          <div className={styles.techStackLoop}>
            <div className={styles.techStackTrack}>
              {[...techStack, ...techStack, ...techStack].map((tech, index) => (
                <div key={index} className={styles.techItem} title={`We use ${tech.name} for superior performance`}>
                  <div className={styles.techIconGlow}>{tech.icon}</div>
                  <div className={styles.techName}>{tech.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* How We Work (Replacing Portfolio) */}
      <section id="howWeWork" className={`${styles.portfolio} ${styles.animateOnScroll}`} style={{ background: '#ffffff', padding: '6rem 2rem' }}>
        <div className={styles.portfolioContent} style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className={styles.servicesHeader}>
            <h2 className={styles.sectionTitle} style={{ whiteSpace: 'nowrap' }}>How We Build</h2>
            <p className={styles.servicesSubtitle}>A practical, structured approach focused on execution — not promises.</p>
          </div>


          <div className={styles.howWeWorkGrid}>
            {howWeWork.map((item, index) => (
              <div key={index} className={styles.serviceCard} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={styles.serviceCardInner} style={{ height: 'auto', minHeight: '250px', background: 'rgba(255,255,255,0.8)', border: '1px solid #e2e8f0' }}>
                  <div className={styles.serviceNumber} style={{ opacity: 0.5 }}>0{index + 1}</div>
                  <div className={styles.serviceContent} style={{ marginTop: '60px' }}>
                    <h3 className={styles.serviceTitle}>{item.title}</h3>
                    <p className={styles.serviceDescription}>{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* FAQ Section */}
      <section id="faq" className={`${styles.faqSection} ${styles.animateOnScroll}`}>
        <div className={styles.faqContainer}>
          <div className={styles.faqHeader}>
            <div className={styles.heroEyebrow}>● Support</div>
            <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
          </div>
          <div className={styles.faqGrid}>
            {faq.map((item, index) => (
              <div key={index} className={classNames(styles.faqItem, openFaqIndex === index && styles.active)}>
                <button className={styles.faqQuestion} onClick={() => toggleFaq(index)}>
                  <span>{item.question}</span>
                  {openFaqIndex === index ? (
                    <Minus className={styles.faqIcon} size={20} />
                  ) : (
                    <Plus className={styles.faqIcon} size={20} />
                  )}
                </button>
                <div className={styles.faqAnswer}>
                  {item.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
