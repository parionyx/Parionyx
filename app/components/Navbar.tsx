import { useState, useEffect, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import classNames from "classnames";
import styles from "./Navbar.module.css";
import { ChevronDown, Globe, Zap, Palette, MapPin, Bot, MessageSquare, Database } from "lucide-react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    // Prevent body scroll when menu is open
    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isMenuOpen]);

    return (
        <>
            <nav className={classNames(styles.nav, scrolled && styles.navScrolled)}>
                <div className={styles.navContent}>
                    <Link to="/" className={styles.logo}>
                        <img src="/parionyx-logo.png" alt="Parionyx" className={styles.logoImage} />
                        <span className={styles.logoText}>PARIONYX</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className={styles.navRight}>
                        <ul className={styles.navLinks}>
                            
                            {/* Services Mega Menu */}
                            <li className={styles.navItemWithDropdown}>
                                <button className={styles.navLink}>
                                    Services <ChevronDown size={14} className={styles.chevron} />
                                </button>
                                <div className={styles.megaMenu}>
                                    <div className={styles.megaMenuGrid}>
                                        <div className={styles.megaColumn}>
                                            <h4>Digital Presence</h4>
                                            <Link to="/services/website-development" className={styles.megaLink}>
                                                <Globe size={18} />
                                                <div>
                                                    <span className={styles.megaTitle}>Web Development</span>
                                                    <span className={styles.megaDesc}>High-performance business sites</span>
                                                </div>
                                            </Link>
                                            <Link to="/services/landing-page-development" className={styles.megaLink}>
                                                <Zap size={18} />
                                                <div>
                                                    <span className={styles.megaTitle}>Landing Pages</span>
                                                    <span className={styles.megaDesc}>Conversion-optimized pages</span>
                                                </div>
                                            </Link>
                                            <Link to="/services/branding" className={styles.megaLink}>
                                                <Palette size={18} />
                                                <div>
                                                    <span className={styles.megaTitle}>Branding</span>
                                                    <span className={styles.megaDesc}>Premium identity design</span>
                                                </div>
                                            </Link>
                                            <Link to="/services/google-business-profile" className={styles.megaLink}>
                                                <MapPin size={18} />
                                                <div>
                                                    <span className={styles.megaTitle}>Google Business</span>
                                                    <span className={styles.megaDesc}>Local SEO domination</span>
                                                </div>
                                            </Link>
                                        </div>
                                        <div className={styles.megaColumn}>
                                            <h4>AI & Automation</h4>
                                            <Link to="/services/ai-automation" className={styles.megaLink}>
                                                <Bot size={18} />
                                                <div>
                                                    <span className={styles.megaTitle}>AI Automation</span>
                                                    <span className={styles.megaDesc}>Agents and workflows</span>
                                                </div>
                                            </Link>
                                            <Link to="/services/whatsapp-automation" className={styles.megaLink}>
                                                <MessageSquare size={18} />
                                                <div>
                                                    <span className={styles.megaTitle}>WhatsApp Automation</span>
                                                    <span className={styles.megaDesc}>Support & marketing bots</span>
                                                </div>
                                            </Link>
                                        </div>
                                        <div className={styles.megaColumn}>
                                            <h4>Software</h4>
                                            <Link to="/services/custom-crm" className={styles.megaLink}>
                                                <Database size={18} />
                                                <div>
                                                    <span className={styles.megaTitle}>Custom CRM</span>
                                                    <span className={styles.megaDesc}>Tailor-made enterprise software</span>
                                                </div>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li>
                                <Link to="/work" className={styles.navLink}>
                                    Work
                                </Link>
                            </li>
                            <li>
                                <Link to="/pricing" className={styles.navLink}>
                                    Pricing
                                </Link>
                            </li>

                            {/* Company Dropdown */}
                            <li className={styles.navItemWithDropdown}>
                                <button className={styles.navLink}>
                                    Company <ChevronDown size={14} className={styles.chevron} />
                                </button>
                                <div className={styles.simpleDropdown}>
                                    <Link to="/about" className={styles.dropdownLink}>About Us</Link>
                                    <Link to="/blog" className={styles.dropdownLink}>Blog</Link>
                                    <Link to="/contact" className={styles.dropdownLink}>Contact</Link>
                                </div>
                            </li>
                        </ul>
                        <Link to="/schedule" className={styles.navCta}>
                            Book Consultation
                        </Link>
                    </div>

                    {/* Hamburger — mobile only */}
                    <button
                        className={styles.hamburger}
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                    >
                        <span className={classNames(styles.bar, isMenuOpen && styles.barOpen1)} />
                        <span className={classNames(styles.bar, isMenuOpen && styles.barOpen2)} />
                        <span className={classNames(styles.bar, isMenuOpen && styles.barOpen3)} />
                    </button>
                </div>
            </nav>

            {/* Mobile Drawer */}
            <div
                className={classNames(styles.mobileOverlay, isMenuOpen && styles.mobileOverlayVisible)}
                onClick={() => setIsMenuOpen(false)}
                aria-hidden="true"
            />
            <div className={classNames(styles.mobileDrawer, isMenuOpen && styles.mobileDrawerOpen)}>
                <div className={styles.mobileNavLinks}>
                    
                    {/* Services Accordion */}
                    <div className={styles.mobileAccordion}>
                        <button 
                            className={styles.mobileAccordionTrigger} 
                            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        >
                            Services <ChevronDown size={16} className={classNames(styles.mobileChevron, mobileServicesOpen && styles.mobileChevronOpen)} />
                        </button>
                        <div className={classNames(styles.mobileAccordionContent, mobileServicesOpen && styles.mobileAccordionContentOpen)}>
                            <Link to="/services/website-development" className={styles.mobileSubLink} onClick={() => setIsMenuOpen(false)}>Web Development</Link>
                            <Link to="/services/landing-page-development" className={styles.mobileSubLink} onClick={() => setIsMenuOpen(false)}>Landing Pages</Link>
                            <Link to="/services/branding" className={styles.mobileSubLink} onClick={() => setIsMenuOpen(false)}>Branding</Link>
                            <Link to="/services/google-business-profile" className={styles.mobileSubLink} onClick={() => setIsMenuOpen(false)}>Google Business</Link>
                            <Link to="/services/ai-automation" className={styles.mobileSubLink} onClick={() => setIsMenuOpen(false)}>AI Automation</Link>
                            <Link to="/services/whatsapp-automation" className={styles.mobileSubLink} onClick={() => setIsMenuOpen(false)}>WhatsApp Automation</Link>
                            <Link to="/services/custom-crm" className={styles.mobileSubLink} onClick={() => setIsMenuOpen(false)}>Custom CRM</Link>
                        </div>
                    </div>

                    <Link to="/work" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Work</Link>
                    <Link to="/pricing" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Pricing</Link>
                    
                    {/* Company Accordion */}
                    <div className={styles.mobileAccordion}>
                        <button 
                            className={styles.mobileAccordionTrigger} 
                            onClick={() => setMobileCompanyOpen(!mobileCompanyOpen)}
                        >
                            Company <ChevronDown size={16} className={classNames(styles.mobileChevron, mobileCompanyOpen && styles.mobileChevronOpen)} />
                        </button>
                        <div className={classNames(styles.mobileAccordionContent, mobileCompanyOpen && styles.mobileAccordionContentOpen)}>
                            <Link to="/about" className={styles.mobileSubLink} onClick={() => setIsMenuOpen(false)}>About Us</Link>
                            <Link to="/blog" className={styles.mobileSubLink} onClick={() => setIsMenuOpen(false)}>Blog</Link>
                            <Link to="/contact" className={styles.mobileSubLink} onClick={() => setIsMenuOpen(false)}>Contact</Link>
                        </div>
                    </div>
                </div>
                
                <Link to="/schedule" className={styles.mobileCtaButton} onClick={() => setIsMenuOpen(false)}>
                    Book Consultation
                </Link>
            </div>
        </>
    );
}
