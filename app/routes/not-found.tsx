import { Link } from "react-router";
import styles from "./not-found.module.css";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className={styles.container}>
            {/* Ambient Blobs */}
            <div className={`${styles.blob} ${styles.blob1}`} />
            <div className={`${styles.blob} ${styles.blob2}`} />

            <div className={styles.content}>
                <div className={styles.errorCode}>404</div>
                <h1 className={styles.title}>Page Not Found</h1>
                <p className={styles.description}>
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>

                <Link to="/" className={styles.button}>
                    <ArrowLeft size={20} />
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
