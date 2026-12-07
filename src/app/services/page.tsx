import type { Metadata } from "next";
import { PageIntro } from "@/components/layout-primitives";
import { ServiceCards } from "@/components/service-cards";
import site from "@/components/site.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore commercial printing, branding and signage, apparel and merchandise, and custom packaging from CityView Printers in Kisumu.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro id="services-title" title="Services">
        <p>Explore our printing, signage, merchandise and packaging services.</p>
      </PageIntro>

      <div className={site.pageLead}>
        <ServiceCards />
      </div>
    </>
  );
}
