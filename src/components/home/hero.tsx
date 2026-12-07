import Image from "next/image";
import Link from "next/link";
import { CityBackdrop } from "@/components/city-backdrop";
import { foundedYear } from "@/content/about";
import styles from "./home.module.css";

const studioFacts = [
  { label: "Clients served", value: "100+" },
  { label: "Founded", value: foundedYear },
  { label: "Team members", value: "20+" },
  { label: "Based in", value: "Kisumu, Kenya" },
];

export function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <CityBackdrop eager />
      <div className={styles.heroIntro}>
        <h1 id="hero-title">Printing and branding in Kisumu</h1>
        <p>We make business cards, shop signs, branded apparel and custom packaging for businesses and events.</p>
      </div>
      <div className={styles.heroStage}>
        <p className={styles.heroWordmark} aria-hidden="true">CityView</p>
        <div className={styles.heroCutout}>
          <span className={styles.contactShadow} aria-hidden="true" />
          <div className={styles.floatingCutout}>
            <Image
              src="/images/cityview-studio-cutout.webp"
              alt="Studio mockup of a branded canvas tote, packaging, brochure and business cards"
              fill
              preload
              sizes="(max-width: 760px) min(65vw, 341px), min(45vw, 449px)"
              className={styles.cutoutImage}
            />
            <span className={styles.cutoutLighting} aria-hidden="true" />
          </div>
        </div>
        <dl className={`site-grid ${styles.cornerFacts}`}>
          {studioFacts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.dock}>
        <Link href="/quote" className="site-action">Start your project</Link>
      </div>
    </section>
  );
}
