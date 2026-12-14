import FaqHero from "@/components/website/faq/FaqHero";
import FaqAccordion from "@/components/website/faq/FaqAccordion";
import FaqSideVisual from "@/components/website/faq/FaqSideVisual";
import FaqCta from "@/components/website/faq/FaqCta";
import { FAQ_DATA } from "@/data/faqData";
import styles from "./faq.module.css";

export const metadata = {
  title: "FAQ | Help Center",
  description:
    "Find answers to common questions about orders, shipping, returns, payments, and more.",
};

export default function FaqPage() {
  return (
    <div className={styles.page}>
      {/* Header — apni jagah, full width boxed */}
      <FaqHero />

      {/* Main 2-column area */}
      <div className={styles.mainWrapper}>
        <div className={styles.container}>
          <div className={styles.layout}>
            {/* LEFT — sticky visual */}
            <FaqSideVisual />

            {/* RIGHT — accordion */}
            <div className={styles.content}>
              <FaqAccordion categories={FAQ_DATA} />

              <div className={styles.ctaSpacer}>
                <FaqCta />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
