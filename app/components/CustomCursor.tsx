import { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router";
import styles from "./CustomCursor.module.css";

export default function CustomCursor() {
    // using refs for direct DOM manipulation to avoid re-renders on every frame
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const updateCursor = (e: MouseEvent) => {
            if (!isVisible) setIsVisible(true);

            // Direct DOM update for performance
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            }
            if (ringRef.current) {
                // specific delay/easing handled by CSS transition, just update position
                // For true "lag" effect, we'd need requestAnimationFrame, but CSS transition is efficient enough for simple feel
                ringRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            }
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // Check if target is interactive
            const isInteractive =
                target.tagName === "BUTTON" ||
                target.tagName === "A" ||
                target.tagName === "INPUT" ||
                target.closest("button") ||
                target.closest("a") ||
                target.closest(".interactive") || // check for class in parents too
                target.classList.contains("interactive");

            setIsHovering(!!isInteractive);
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        window.addEventListener("mousemove", updateCursor);
        window.addEventListener("mouseover", handleMouseOver);
        document.addEventListener("mouseleave", handleMouseLeave);
        document.addEventListener("mouseenter", handleMouseEnter);

        return () => {
            window.removeEventListener("mousemove", updateCursor);
            window.removeEventListener("mouseover", handleMouseOver);
            document.removeEventListener("mouseleave", handleMouseLeave);
            document.removeEventListener("mouseenter", handleMouseEnter);
        };
    }, [isVisible]);

    // Reset hover state on route change
    useEffect(() => {
        setIsHovering(false);
    }, [location]);

    if (typeof window === "undefined") return null;

    return (
        <>
            <div
                ref={dotRef}
                className={`${styles.cursorDot} ${isVisible ? styles.visible : ""} ${isHovering ? styles.hovering : ""}`}
            />
            <div
                ref={ringRef}
                className={`${styles.cursorRing} ${isVisible ? styles.visible : ""} ${isHovering ? styles.hovering : ""}`}
            />
        </>
    );
}
