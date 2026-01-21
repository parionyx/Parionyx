import type { Route } from "./+types/contact";
import styles from "./contact.module.css";
import { Link } from "react-router";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner"; // Assuming sonner is available based on package.json

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Contact Us - Parionyx Tech Solutions" },
    {
      name: "description",
      content: "Get in touch with Parionyx Tech Solutions. We're here to help transform your business.",
    },
    { property: "og:title", content: "Contact Us - Parionyx Tech Solutions" },
    { property: "og:description", content: "Get in touch with Parionyx Tech Solutions. We're here to help transform your business." },
  ];
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate network request or preparation time
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Handle form submission - currently using mailto as fallback
    // TODO: Replace with actual API call (e.g., EmailJS, Formspree, or custom backend)
    const mailtoLink = `mailto:parionyx@gmail.com?subject=Contact from ${formData.name}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;

    toast.success("Opening your email client...", {
      description: "Please send the pre-filled email to contact us."
    });

    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className={styles.page}>


      <div className={styles.container}>
        <div className={styles.hero}>
          <h1 className={styles.title}>Let's Build Something Amazing</h1>
          <p className={styles.subtitle}>
            Have a project in mind? We'd love to hear from you.
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.contactInfo}>
            <h2 className={styles.sectionTitle}>Get in Touch</h2>
            <p className={styles.description}>
              Whether you have a question about features, pricing, need a demo, or anything else, our team is ready to answer all your questions.
            </p>

            <div className={styles.infoCards}>
              <div className={styles.infoCard}>
                <Mail className={styles.infoIcon} />
                <h3 className={styles.infoTitle}>Email</h3>
                <a href="mailto:parionyx@gmail.com" className={styles.infoLink}>
                  parionyx@gmail.com
                </a>
              </div>

              <div className={styles.infoCard}>
                <Phone className={styles.infoIcon} />
                <h3 className={styles.infoTitle}>Phone</h3>
                <p className={styles.infoText}>Available 24/7</p>
              </div>

              <div className={styles.infoCard}>
                <MapPin className={styles.infoIcon} />
                <h3 className={styles.infoTitle}>Location</h3>
                <p className={styles.infoText}>
                  Sector 48, Gurugram<br />
                  Haryana, India
                </p>
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={styles.input}
                  placeholder="Your name"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={styles.input}
                  placeholder="your@email.com"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="company" className={styles.label}>Company (Optional)</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Your company name"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className={styles.textarea}
                  placeholder="Tell us about your project..."
                />
              </div>

              <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className={`${styles.sendIcon} animate-spin`} />
                ) : (
                  <Send className={styles.sendIcon} />
                )}
                {isSubmitting ? "Opening Mail..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
