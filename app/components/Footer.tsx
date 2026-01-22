import { Link } from "react-router";
import styles from "./Footer.module.css";
import { Twitter, Github, Mail, Linkedin, MapPin, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer id="footer" className={styles.footer}>
            <div className={styles.footerContent}>
                <div className={styles.footerBrand}>
                    <div className={styles.footerLogoWrapper}>
                        <img src="/parionyx-logo.png" alt="Parionyx" className={styles.footerLogoImage} />
                        <span className={styles.footerLogoText}>PARIONYX.</span>
                    </div>
                    <p className={styles.footerTagline}>
                        Architecting the autonomous future through world-class software and AI excellence.
                    </p>
                    <div className={styles.footerContactInfo}>
                        <div className={styles.contactItem}>
                            <MapPin size={16} className={styles.contactIcon} />
                            <span>Sector 48, Gurugram, Haryana</span>
                        </div>
                        <div className={styles.contactItem}>
                            <Mail size={16} className={styles.contactIcon} />
                            <a href="mailto:parionyx@gmail.com">parionyx@gmail.com</a>
                        </div>
                        <div className={styles.contactItem}>
                            <Phone size={16} className={styles.contactIcon} />
                            <span>Available 24/7</span>
                        </div>
                    </div>
                    <div className={styles.footerSocials}>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                            <Twitter size={18} />
                        </a>
                        <a
                            href="https://www.linkedin.com/company/parionyx-tech-solutions"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialIcon}
                        >
                            <Linkedin size={18} />
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                            <Github size={18} />
                        </a>
                        <a href="mailto:parionyx@gmail.com" className={styles.socialIcon}>
                            <Mail size={18} />
                        </a>
                    </div>
                </div>
                <div className={styles.footerSection}>
                    <h4 className={styles.footerSectionTitle}>Company</h4>
                    <Link to="/about" className={styles.footerLink}>
                        About Us
                    </Link>
                    <Link to="/faq" className={styles.footerLink}>
                        FAQ
                    </Link>
                    <Link to="/#services" className={styles.footerLink}>
                        Services
                    </Link>
                    <Link to="/#howWeWork" className={styles.footerLink}>
                        How We Work
                    </Link>
                </div>
                <div className={styles.footerSection}>
                    <h4 className={styles.footerSectionTitle}>Solutions</h4>
                    <Link to="/services/ai-automation" className={styles.footerLink}>
                        AI Automation
                    </Link>
                    <Link to="/services/software-dev" className={styles.footerLink}>
                        Software Dev
                    </Link>
                    <Link to="/services/ui-ux-design" className={styles.footerLink}>
                        UI/UX Design
                    </Link>
                    <Link to="/services/crm-systems" className={styles.footerLink}>
                        CRM Systems
                    </Link>
                </div>
                <div className={styles.footerSection}>
                    <h4 className={styles.footerSectionTitle}>Get in Touch</h4>
                    <p className={styles.newsletterText}>Ready to transform your business?</p>
                    <a href="https://wa.me/917678680338" target="_blank" rel="noopener noreferrer" className={styles.footerCtaButton}>
                        WhatsApp Us
                    </a>
                </div>
            </div>
            <div className={styles.footerBottom}>
                <p className={styles.footerCopyright}>© 2026 PARIONYX TECH SOLUTIONS. ALL RIGHTS RESERVED.</p>
                <div className={styles.footerLinks}>
                    <Link to="/privacy" className={styles.footerBottomLink}>
                        PRIVACY POLICY
                    </Link>
                    <Link to="/faq" className={styles.footerBottomLink}>
                        FAQ
                    </Link>
                </div>
            </div>
        </footer>
    );
}
