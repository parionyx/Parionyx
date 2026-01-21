import styles from "./Loader.module.css";
import classNames from "classnames";

interface LoaderProps {
    visible: boolean;
}

export default function Loader({ visible }: LoaderProps) {
    return (
        <div className={classNames(styles.loaderWrapper, !visible && styles.hidden)}>
            <div className={styles.loader}>
                <span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </span>
                <div className={styles.base}>
                    <span></span>
                    <div className={styles.face}></div>
                </div>
            </div>
            <div className={styles.longfazers}>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    );
}
