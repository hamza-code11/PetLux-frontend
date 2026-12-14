import styles from "./FaqSideVisual.module.css";

export default function FaqSideVisual() {
  return (
    <aside className={styles.visual}>
      <div className={styles.visualInner}>
        {/* Decorative blobs */}
        <span className={styles.blobYellow} aria-hidden="true" />
        <span className={styles.blobSoft} aria-hidden="true" />

        {/* Illustration SVG */}
        <svg
          className={styles.illustration}
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Big question bubble */}
          <rect
            x="60"
            y="70"
            width="280"
            height="200"
            rx="24"
            fill="var(--color-background)"
            stroke="var(--color-border)"
            strokeWidth="2"
          />

          {/* Question mark */}
          <path
            d="M170 130c0-16.5 13.5-30 30-30s30 13.5 30 30c0 12-7 19-14 25-5 4-8 8-8 15"
            stroke="var(--color-foreground)"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="200" cy="200" r="7" fill="var(--color-foreground)" />

          {/* Small accent bubble top-right */}
          <rect
            x="270"
            y="40"
            width="60"
            height="60"
            rx="18"
            fill="var(--color-yellow)"
          />
          <path
            d="M292 70l10 10 16-16"
            stroke="#111"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Bottom chat bubble */}
          <rect
            x="90"
            y="290"
            width="180"
            height="52"
            rx="16"
            fill="var(--color-surface)"
            stroke="var(--color-border)"
            strokeWidth="2"
          />
          <circle cx="120" cy="316" r="6" fill="var(--color-muted)" />
          <circle cx="150" cy="316" r="6" fill="var(--color-muted)" />
          <circle cx="180" cy="316" r="6" fill="var(--color-muted)" />

          {/* Floating dots */}
          <circle cx="340" cy="200" r="8" fill="var(--color-yellow)" />
          <circle cx="330" cy="240" r="4" fill="var(--color-muted)" />
          <circle cx="40" cy="180" r="5" fill="var(--color-yellow)" />
        </svg>
      </div>

      <div className={styles.caption}>
        <h3>We&apos;ve Got Answers</h3>
        <p>
          Find answers to common questions about orders, payments, delivery, and more. Still need help? Our support team is here to assist you.
        </p>
      </div>
    </aside>
  );
}
