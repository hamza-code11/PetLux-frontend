"use client";

import { useState } from "react";
import styles from "./FaqAccordion.module.css";
import type { FaqCategory } from "@/data/faqData";

interface Props {
  categories: FaqCategory[];
}

export default function FaqAccordion({ categories }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.wrapper}>
      {categories.map((cat) => (
        <section key={cat.category} className={styles.category}>
          <h2 className={styles.categoryTitle}>{cat.category}</h2>

          <div className={styles.list}>
            {cat.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                >
                  <button
                    type="button"
                    className={styles.trigger}
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                  >
                    <span className={styles.question}>{item.question}</span>
                    <span
                      className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}
                      aria-hidden="true"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    className={`${styles.panel} ${isOpen ? styles.panelOpen : ""}`}
                    role="region"
                  >
                    <div className={styles.panelInner}>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
