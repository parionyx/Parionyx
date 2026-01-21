import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import classNames from "classnames";
import styles from "./Navbar.module.css";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent, sectionId: string) => {
        e.preventDefault();
        if (location.pathname === "/") {
            scrollToSection(sectionId);
        } else {
            navigate(`/?scrollTo=${sectionId}`);
        }
    };

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const navHeight = 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    // Handle cross-page scrolling
    useEffect(() => {
        if (location.pathname === "/" && location.search.includes("scrollTo")) {
            const params = new URLSearchParams(location.search);
            const section = params.get("scrollTo");
            if (section) {
                // Wait a bit for render
                setTimeout(() => scrollToSection(section), 100);
            }
        }
    }, [location]);

    return (
        <nav className={classNames(styles.nav, scrolled && styles.navScrolled)}>
            <div className={styles.navContent}>
                <Link to="/" className={styles.logo}>
                    <img src="/parionyx-logo.png" alt="Parionyx" className={styles.logoImage} />
                    <span className={styles.logoText}>PARIONYX</span>
                </Link>
                <div className={styles.navRight}>
                    <ul className={styles.navLinks}>
                        <li>
                            <Link to="/#services" className={styles.navLink} onClick={(e) => handleNavClick(e, "services")}>
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link to="/#techStack" className={styles.navLink} onClick={(e) => handleNavClick(e, "techStack")}>
                                Our Technologies
                            </Link>
                        </li>
                        <li>
                            <Link to="/#howWeWork" className={styles.navLink} onClick={(e) => handleNavClick(e, "howWeWork")}>
                                How We Work
                            </Link>
                        </li>
                        <li>
                            <Link to="/#faq" className={styles.navLink} onClick={(e) => handleNavClick(e, "faq")}>
                                FAQ
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact" className={styles.navLink}>
                                Contact
                            </Link>
                        </li>
                    </ul>
                    <a href="https://wa.me/917678680338" target="_blank" rel="noopener noreferrer" className={styles.navCta}>
                        WhatsApp Us
                    </a>
                </div>
            </div>
        </nav>
    );
}
