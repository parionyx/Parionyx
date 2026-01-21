import { useEffect, useState } from "react";
import styles from "./InteractiveBackground.module.css";

export default function InteractiveBackground() {
    const [position, setPosition] = useState({ x: 50, y: 50 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Calculate percentage for smoother usage in gradients
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            setPosition({ x, y });
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div
            className={styles.interactiveBg}
            style={{
                background: `radial-gradient(circle at ${position.x}% ${position.y}%, rgba(14, 165, 233, 0.15), transparent 40%)`,
            }}
        />
    );
}
