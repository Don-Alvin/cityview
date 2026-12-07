import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";
import styles from "./service-cards.module.css";

export function ServiceCards({ heading: Heading = "h2" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className={`site-grid ${styles.cards}`} aria-label="CityView services" role="list">
      {services.map(({ slug, title, teaser, previewImage }) => (
        <li key={slug} className={styles.card}>
          <Link href={`/services/${slug}`} aria-labelledby={`card-${slug}`} className={styles.cardLink}>
            {previewImage && (
              <div className={styles.image} data-service={slug}>
                <Image
                  src={previewImage.src}
                  alt={previewImage.alt}
                  fill
                  quality={80}
                  sizes="(min-width: 1200px) 268px, (min-width: 1024px) 23vw, (max-width: 640px) 92vw, 46vw"
                />
              </div>
            )}
            <div className={styles.copy}>
              <Heading id={`card-${slug}`}>{title}</Heading>
              <p>{teaser}</p>
              <span className="text-link">View service</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
