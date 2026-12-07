import Image from "next/image";
import Link from "next/link";
import site from "@/components/site.module.css";
import styles from "./home.module.css";

const steps = [
  {
    title: "Send us your project details",
    description: "Tell us what you need printed, the quantity and your deadline. Include the size if you know it.",
  },
  {
    title: "Agree on the materials and finish",
    description: "We’ll go over the options with you before we start production.",
  },
];

const brief = [
  { label: "Service", value: "Event branding" },
  { label: "Items", value: "Backdrops, banners and T-shirts" },
  { label: "Finish", value: "To confirm" },
];

function galleryPhoto(time: string) {
  return "/gallery/" + encodeURIComponent(`WhatsApp Image 2026-11-10 at ${time}.jpeg`);
}

export function Workflow() {
  return (
    <section id="trust" className={`site-grid section-gap ${styles.workflow}`} aria-labelledby="workflow-title">
      <div className={styles.workflowGuide}>
        <h2 id="workflow-title" className={site.sectionTitle}>How to start a project</h2>
        <ol className={styles.workflowSteps} role="list">
          {steps.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <Link href="/quote" className="site-action">Request a quote</Link>
      </div>

      <aside className={styles.workflowExample} aria-labelledby="brief-title">
        <div className={styles.workflowPhotos}>
          <div>
            <Image
              src={galleryPhoto("09.35.36")}
              alt="Matching red and white printed panels arranged in a row"
              fill
              quality={80}
              sizes="(max-width: 760px) 61vw, (max-width: 1200px) 33vw, 375px"
            />
          </div>
          <div>
            <Image
              src={galleryPhoto("09.44.43")}
              alt="Pink and white shirts with matching multicolour lettering"
              fill
              quality={80}
              sizes="(max-width: 760px) 31vw, (max-width: 1200px) 16vw, 190px"
            />
          </div>
        </div>
        <div className={styles.workflowBrief}>
          <h3 id="brief-title">Example project brief</h3>
          <dl>
            {brief.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>
    </section>
  );
}
