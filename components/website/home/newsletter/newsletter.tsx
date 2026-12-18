"use client";

import { useState } from "react";
import { useSubscribeNewsletter } from "@/hooks/useNewsletter";
import { useToast } from "@/components/ui/Toast/ToastContext";
import styles from "./newsletter.module.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const { mutate: subscribe, isPending } = useSubscribeNewsletter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    subscribe(
      { email: email.trim() },
      {
        onSuccess: (data) => {
          toast.success(data.message || "Subscribed successfully!");
          setEmail("");
        },
        onError: (err: any) => {
          const status = err?.response?.status;
          const msg =
            err?.response?.data?.message ||
            (status === 422
              ? "This email is already subscribed."
              : "Something went wrong. Please try again.");
          toast.error(msg);
        },
      }
    );
  };

  return (
    <section className={styles.section} aria-labelledby="newsletter-title">
      <div className={styles.wrapper}>
        <div className={styles.card}>
          {/* Left: Text + Form */}
          <div className={styles.content}>
            <span className={styles.eyebrow}>
              <PawIcon size={14} /> Join our pack
            </span>

            <h2 id="newsletter-title" className={styles.title}>
              Subscribe to Our <span className={styles.highlight}>Newsletter</span>
            </h2>

            <p className={styles.subtitle}>
              Get updates on new products, special offers and pet care tips
              straight to your inbox.
            </p>

            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                className={styles.input}
                required
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isPending}
              />
              <button
                type="submit"
                className={styles.button}
                disabled={isPending}
              >
                {isPending ? "Subscribing..." : "Subscribe"}
                {!isPending && (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                )}
              </button>
            </form>

            <p className={styles.note}>No spam, ever. Unsubscribe anytime.</p>
          </div>

          {/* Right: Illustration */}
          <div className={styles.art} aria-hidden="true">
            <div className={styles.circle}>
              <PawIcon size={140} className={styles.bigPaw} />
            </div>

            <span className={`${styles.chip} ${styles.chipOne}`}>
              <TagIcon /> Exclusive offers
            </span>
            <span className={`${styles.chip} ${styles.chipTwo}`}>
              <SparkIcon /> New arrivals
            </span>
            <span className={`${styles.chip} ${styles.chipThree}`}>
              <HeartIcon /> Pet care tips
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Small inline icons ---------- */

function PawIcon({
  size = 24,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
    >
      <ellipse cx="32" cy="42" rx="14" ry="12" />
      <ellipse cx="13" cy="26" rx="6" ry="8" />
      <ellipse cx="26" cy="14" rx="6" ry="8" />
      <ellipse cx="40" cy="14" rx="6" ry="8" />
      <ellipse cx="53" cy="26" rx="6" ry="8" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
      <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}
