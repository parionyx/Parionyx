import { Link } from "react-router";
import styles from "./Footer.module.css";
import { Twitter, Github, Mail, Linkedin, MapPin, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer id="footer" className={styles.footer}>
            <div className={styles.footerContent}>
                
                {/* Column 1: Brand */}
                <div className={styles.footerBrand}>
                    <div className={styles.footerLogoWrapper}>
                        <img src="/parionyx-logo.png" alt="Parionyx" className={styles.footerLogoImage} />
                        <span className={styles.footerLogoText}>PARIONYX.</span>
                    </div>
                    <p className={styles.footerTagline}>
                        Your Technology Partner for Business Growth
                    </p>
                    <div className={styles.footerSocials} style={{ marginTop: '1.5rem' }}>
                        <a href="https://twitter.com/parionyx" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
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
                        <a href="https://github.com/parionyx" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                            <Github size={18} />
                        </a>
                    </div>
                </div>

                {/* Column 2: Services */}
                <div className={styles.footerSection}>
                    <h4 className={styles.footerSectionTitle}>Services</h4>
                    <Link to="/services/website-development" className={styles.footerLink}>Web Development</Link>
                    <Link to="/services/landing-page-development" className={styles.footerLink}>Landing Pages</Link>
                    <Link to="/services/custom-crm" className={styles.footerLink}>Custom CRM</Link>
                    <Link to="/services/ai-automation" className={styles.footerLink}>AI Automation</Link>
                    <Link to="/services/whatsapp-automation" className={styles.footerLink}>WhatsApp Automation</Link>
                    <Link to="/services/branding" className={styles.footerLink}>Branding</Link>
                    <Link to="/services/google-business-profile" className={styles.footerLink}>Local SEO</Link>
                </div>

                {/* Column 3: Company */}
                <div className={styles.footerSection}>
                    <h4 className={styles.footerSectionTitle}>Company</h4>
                    <Link to="/about" className={styles.footerLink}>About Us</Link>
                    <Link to="/work" className={styles.footerLink}>Our Work</Link>
                    <Link to="/pricing" className={styles.footerLink}>Pricing</Link>
                    <Link to="/blog" className={styles.footerLink}>Blog & Insights</Link>
                    <Link to="/contact" className={styles.footerLink}>Contact Us</Link>
                </div>

                {/* Column 4: Legal & Contact */}
                <div className={styles.footerSection}>
                    <h4 className={styles.footerSectionTitle}>Get in Touch</h4>
                    
                    <div className={styles.footerContactInfo} style={{ marginBottom: '1.5rem' }}>
                        <div className={styles.contactItem}>
                            <Mail size={16} className={styles.contactIcon} />
                            <a href="mailto:info@parionyx.com">info@parionyx.com</a>
                        </div>
                        <div className={styles.contactItem}>
                            <Phone size={16} className={styles.contactIcon} />
                            <span>+91 76786 80338</span>
                        </div>
                        <div className={styles.contactItem}>
                            <MapPin size={16} className={styles.contactIcon} />
                            <span>Sector 48, Gurugram</span>
                        </div>
                    </div>
                    
                    <h4 className={styles.footerSectionTitle} style={{ marginTop: '1rem', marginBottom: '0.75rem' }}>Legal</h4>
                    <Link to="/privacy" className={styles.footerLink}>Privacy Policy</Link>
                    <Link to="/terms" className={styles.footerLink}>Terms of Service</Link>
                </div>
            </div>
            
            <div className={styles.footerBottom}>
                <p className={styles.footerCopyright}>© {new Date().getFullYear()} PARIONYX TECH SOLUTIONS. ALL RIGHTS RESERVED.</p>
            </div>
        </footer>
    );
}
