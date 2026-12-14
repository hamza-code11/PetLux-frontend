import Link from "next/link";
import styles from "./FaqHero.module.css";

export default function FaqHero() {
  return (
    <div className={styles.heroWrapper}>
      <div className={styles.container}>
        <nav className={styles.breadcrumbs}>
          <Link href="/">Home</Link>
          <span className={styles.separator}>/</span>
          <span className={styles.current}>FAQ</span>
        </nav>

        <div className={styles.headerContent}>
          <h1 className={styles.title}>Frequently Asked Questions</h1>
          <p className={styles.subtitle}>
            Quick answers to common questions about orders, shipping, returns,
            payments, and more. Can&apos;t find what you need?{" "}
            <Link href="/contact" className={styles.inlineLink}>
              Contact our team
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
