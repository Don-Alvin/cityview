import { ServiceCards } from "@/components/service-cards";
import site from "@/components/site.module.css";
import styles from "./home.module.css";

export function Features() {
  return (
    <section id="showcase" className="section-gap" aria-labelledby="features-title">
      <div className={`site-grid ${styles.showcaseIntro}`}>
        <h2 id="features-title" className={site.sectionTitle}>Services</h2>
        <p className={site.prose}>
          Printing, signage, branded merchandise and custom packaging for businesses and events.
        </p>
      </div>
      <ServiceCards heading="h3" />
    </section>
  );
}
