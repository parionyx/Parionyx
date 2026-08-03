import type { Route } from "./+types/faq";
import styles from "./faq.module.css";
import { Link } from "react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import classNames from "classnames";
import Footer from "../components/Footer";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "FAQ - Parionyx Tech Solutions" },
    {
      name: "description",
      content: "Frequently asked questions about Parionyx Tech Solutions services, pricing, and processes.",
    },
  ];
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What services does Parionyx offer?",
      answer: "We specialize in AI-powered solutions including AI calling agents, custom software development, web applications, CRM systems, business automation, UI/UX design, and graphic design. Our services are tailored to help businesses scale efficiently and operate smarter."
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope and complexity. A simple website might take 2-4 weeks, while complex AI systems or enterprise software can take 3-6 months. We provide detailed timelines during our initial consultation and maintain transparent communication throughout the development process."
    },
    {
      question: "What is your pricing model?",
      answer: "We offer flexible pricing models including fixed-price projects, hourly rates, and retainer-based engagements. Pricing depends on project scope, technology stack, and timeline. Contact us for a customized quote based on your specific requirements."
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer: "Yes! We offer comprehensive support and maintenance packages to ensure your systems run smoothly. This includes bug fixes, security updates, performance optimization, and feature enhancements. We also provide 24/7 monitoring for critical systems."
    },
    {
      question: "What technologies do you work with?",
      answer: "We work with modern, enterprise-grade technologies including React, Node.js, Python, TensorFlow, AWS, Docker, Kubernetes, PostgreSQL, MongoDB, and more. We stay current with the latest tech trends to deliver cutting-edge solutions."
    },
    {
      question: "Can you integrate with our existing systems?",
      answer: "Absolutely! We specialize in seamless integrations with existing systems, databases, APIs, and third-party services. Our team ensures smooth data migration and minimal disruption to your ongoing operations."
    },
    {
      question: "How do you ensure data security?",
      answer: "Security is our top priority. We implement industry-standard encryption, secure authentication, regular security audits, compliance with data protection regulations (GDPR, etc.), and follow best practices for secure coding and infrastructure management."
    },
    {
      question: "Do you work with startups or only enterprises?",
      answer: "We work with businesses of all sizes—from startups to Fortune 500 companies. Our solutions are scalable and can be tailored to fit your budget and growth trajectory."
    },
    {
      question: "What is your development process?",
      answer: "We follow an agile development methodology with regular sprints, client feedback loops, and iterative improvements. This includes discovery & planning, design & prototyping, development & testing, deployment, and ongoing optimization."
    },
    {
      question: "How can I get started?",
      answer: "Getting started is easy! Simply reach out via our contact form or email us at parionyx@gmail.com. We'll schedule a free consultation to discuss your project, understand your needs, and provide a tailored proposal."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.page}>


      <div className={styles.container}>
        <h1 className={styles.title}>Frequently Asked Questions</h1>
        <p className={styles.subtitle}>Find answers to common questions about our services</p>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <button
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={classNames(styles.chevron, openIndex === index && styles.chevronOpen)}
                />
              </button>
              <div className={classNames(styles.faqAnswer, openIndex === index && styles.faqAnswerOpen)}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <h2>Still have questions?</h2>
          <p>We're here to help! Reach out to us directly.</p>
          <a href="mailto:parionyx@gmail.com" className={styles.ctaButton}>
            Contact Us
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
