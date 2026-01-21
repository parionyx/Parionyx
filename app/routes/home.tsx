import { useEffect, useState } from "react";
import type { Route } from "./+types/home";
import styles from "./home.module.css";
import {
  ArrowRight,
  Plus,
  Minus,
} from "lucide-react";
import classNames from "classnames";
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


  return (
    <div className={styles.page}>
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
                className={styles.heroCtaPrimary}
                style={{
                  background: 'linear-gradient(135deg, #24d6eeff 0%, #25d1e7ff 100%)',
                  boxShadow: '0 4px 20px rgba(47, 170, 228, 0.3), 0 8px 40px rgba(28, 136, 168, 0.2)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <span style={{ position: 'relative', zIndex: 1 }}> Start WhatsApp Chat</span>
                <ArrowRight className={styles.ctaIcon} style={{ position: 'relative', zIndex: 1 }} />
              </a>
              <button
                onClick={() => setIsWizardOpen(true)}
                className={styles.heroCtaPrimary}
                style={{
                  background: 'rgba(14, 165, 233, 0.1)',
                  border: '2px solid #0ea5e9',
                  color: '#0ea5e9',
                  boxShadow: '0 4px 20px rgba(14, 165, 233, 0.15)',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  overflow: 'hidden'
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

      {/* Visual Break 1 - Particle Wave */}
      <div className={styles.visualBreak}>
        <div className={styles.particleContainer}>
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className={styles.particle}
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
        <div className={styles.wavyText}>
          <span>Innovation</span>
          <span className={styles.highlight}>at Scale</span>
        </div>
      </div>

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

      {/* Visual Break 2 - Morphing Blob */}
      <div className={styles.visualBreak2}>
        <div className={styles.morphingBlob}></div>
        <div className={styles.morphingBlob2}></div>
        <div className={styles.splitText}>
          <div className={styles.splitLine}>
            <span>Driving</span>
          </div>
          <div className={styles.splitLine}>
            <span className={styles.highlight}>Results</span>
          </div>
        </div>
      </div>

      {/* How We Work (Replacing Portfolio) */}
      <section id="howWeWork" className={`${styles.portfolio} ${styles.animateOnScroll}`} style={{ background: '#ffffff', padding: '6rem 2rem' }}>
        <div className={styles.portfolioContent} style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className={styles.servicesHeader}>
            <h2 className={styles.sectionTitle} style={{ whiteSpace: 'nowrap' }}>How We Build</h2>
            <p className={styles.servicesSubtitle}>A practical, structured approach focused on execution — not promises.</p>
          </div>


          <div className={styles.servicesGrid} style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-6)' }}>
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

      {/* Visual Break 3 - Glitch Effect */}
      <div className={styles.visualBreak3}>
        <div className={styles.scanline}></div>
        <div className={styles.glitchWrapper}>
          <h2 className={styles.glitchText} data-text="TRUSTED WORLDWIDE">
            TRUSTED WORLDWIDE
          </h2>
        </div>
        <div className={styles.gridPattern}></div>
      </div>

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
