import type { Route } from "./+types/contact";
import styles from "./contact.module.css";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLoaderData } from "react-router";
import { submitToFormSubmit } from "../lib/formsubmit";
import { client } from "../lib/sanity/client";
import { contactPageQuery, globalSettingsQuery } from "../lib/sanity/queries";
import { mapSeoMetadata } from "../lib/sanity/seo";

const SERVICE_OPTIONS = [
  "UI/UX & Graphic Design",
  "Web & Software Development",
  "AI Automation",
  "CRM Tools & Custom Systems",
  "AI Calling Agents",
  "Bulk SMS & WhatsApp Marketing",
];

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
};

export async function clientLoader() {
  const [pageData, settings] = await Promise.all([
    client.fetch(contactPageQuery),
    client.fetch(globalSettingsQuery),
  ]);

  if (!pageData || !settings) {
    throw new Response("Contact Page details not found in CMS", { status: 404 });
  }

  return { pageData, settings };
}

export function meta({ data }: Route.MetaArgs) {
  const pageData = data?.pageData;
  if (!pageData) return [{ title: "Contact Us | Parionyx" }];
  
  return mapSeoMetadata(pageData.seo, {
    title: "Contact Us - Parionyx Tech Solutions",
    description: "Get in touch with Parionyx Tech Solutions. We're here to help transform your business.",
  });
}

export default function Contact() {
  const { pageData, settings } = useLoaderData<typeof clientLoader>();
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { hero, forms } = pageData;
  // Fallback to settings destination email if contactPage doesn't configure custom override
  const contactFormConfig = forms?.find((f: any) => f.formId === "contact-form");
  const targetEmail = contactFormConfig?.destinationEmail || settings?.email || "info@parionyx.com";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitToFormSubmit({
        Name: formData.name,
        Email: formData.email,
        Phone: formData.phone,
        Company: formData.company || "—",
        Service: formData.service,
        Message: formData.message,
        _subject: "New Contact Form - Parionyx",
        _template: "table",
        _captcha: "false",
      }, targetEmail);

      setFormData(EMPTY_FORM);
      toast.success("Thank you! Your request has been submitted successfully. We'll contact you shortly.");
    } catch {
      toast.error("Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.hero}>
          <h1 className={styles.title}>{hero?.heading || "Let's Build Something Amazing"}</h1>
          <p className={styles.subtitle}>{hero?.subheading || "Have a project in mind? We'd love to hear from you."}</p>
        </div>

        <div className={styles.content}>
          <div className={styles.contactInfo}>
            <h2 className={styles.sectionTitle}>Get in Touch</h2>
            <p className={styles.description}>
              Whether you have a question about features, pricing, need a demo, or anything else, our team
              is ready to answer all your questions.
            </p>

            <div className={styles.infoCards}>
              {settings.email && (
                <div className={styles.infoCard}>
                  <Mail className={styles.infoIcon} />
                  <h3 className={styles.infoTitle}>Email</h3>
                  <a href={`mailto:${settings.email}`} className={styles.infoLink}>
                    {settings.email}
                  </a>
                </div>
              )}

              {settings.phone && (
                <div className={styles.infoCard}>
                  <Phone className={styles.infoIcon} />
                  <h3 className={styles.infoTitle}>Phone</h3>
                  <a href={`tel:${settings.phone}`} className={styles.infoLink}>
                    {settings.phone}
                  </a>
                </div>
              )}

              {settings.address && (
                <div className={styles.infoCard}>
                  <MapPin className={styles.infoIcon} />
                  <h3 className={styles.infoTitle}>Office</h3>
                  <p className={styles.infoLink} style={{ margin: 0 }}>
                    {settings.address}
                  </p>
                </div>
              )}
            </div>

            {settings.googleMaps && (
              <div style={{ marginTop: "2rem", width: "100%", height: "250px", borderRadius: "16px", overflow: "hidden", border: "1px solid #e2e8f0" }}>
                <iframe
                  title="Parionyx Office Location"
                  src={settings.googleMaps}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                />
              </div>
            )}
          </div>

          <div className={styles.formContainer}>
            <h2 className={styles.sectionTitle}>{contactFormConfig?.title || "Send us a Message"}</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone" className={styles.label}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 99999 99999"
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="company" className={styles.label}>
                  Company Name (Optional)
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your Company Pvt Ltd"
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="service" className={styles.label}>
                  What Service are you looking for?
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={styles.select}
                  required
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>
                  How can we help you?
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Briefly describe your project..."
                  className={styles.textarea}
                  rows={4}
                  required
                />
              </div>

              <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className={styles.loaderIcon} />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
