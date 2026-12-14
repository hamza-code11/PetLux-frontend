import Link from "next/link";
import styles from "./FaqCta.module.css";

export default function FaqCta() {
  return (
    <div className={styles.ctaBox}>
      <div className={styles.ctaText}>
        <h3>Still have questions?</h3>
        <p>
          Our support team is here to help. Reach out and we&apos;ll get back to
          you as soon as possible.
        </p>
      </div>
      <Link href="/contact" className={styles.ctaBtn}>
        Contact Us
      </Link>
    </div>
  );
}