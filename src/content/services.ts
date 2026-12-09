export type Service = {
  slug: "commercial-printing" | "branding-and-signage" | "apparel-and-merchandise" | "custom-packaging";
  title: string;
  /** Home page row copy. */
  teaser: string;
  previewImage?: { src: string; alt: string };
  /** Service page copy. */
  metaTitle: string;
  metaDescription: string;
  intro: string;
  products: string[];
  /**
   * IMPLEMENTATION.md open item: pricing is undecided. Optional from the
   * start so an answer later is a data change, not a refactor. Renders
   * nothing while undefined.
   */
  priceFrom?: number;
};

export const services: Service[] = [
  {
    slug: "commercial-printing",
    title: "Commercial Printing",
    teaser: "Business cards, flyers, brochures, booklets and office stationery.",
    previewImage: {
      src: "/gallery/WhatsApp%20Image%202026-11-10%20at%2009.44.20.jpeg",
      alt: "Printed business cards laid out on a worktable",
    },
    metaTitle: "Commercial Printing | Business Cards & Brochures in Kisumu",
    metaDescription:
      "CityView Printers produces business cards, flyers, brochures, booklets and office stationery in Kisumu.",
    intro:
      "We design flyers and print materials for promotions, events and everyday business. We also print photos and offer picture framing.",
    products: [
      "Business cards",
      "Flyer design and printing",
      "Brochures, leaflets and booklets",
      "Letterheads and envelopes",
      "Menus and presentation materials",
      "Sticker and label printing",
      "Reflective and transparent sticker printing",
      "Photo paper printing and picture framing",
      "Name tags and door tags",
      "Stamps",
    ],
  },
  {
    slug: "branding-and-signage",
    title: "Branding & Signage",
    teaser: "Shop signs, banners, vehicle graphics and event displays.",
    previewImage: {
      src: "/gallery/WhatsApp%20Image%202026-11-10%20at%2009.44.37.jpeg",
      alt: "A branded resort sign being assembled",
    },
    metaTitle: "Branding & Signage | Shopfronts & Banners in Kisumu",
    metaDescription:
      "CityView Printers makes shopfront signs, roll-up banners, vehicle graphics and event displays in Kisumu.",
    intro:
      "We create logos and mockups. We also make signs, banners, event displays and graphics for vehicles and windows.",
    products: [
      "Logo design and mockups",
      "2D and 3D signage for shopfronts and interiors",
      "Banner printing, including roll-up banners",
      "Teardrop flags and pop-up event displays",
      "Vehicle branding and window graphics",
      "One-way vision printing",
      "Blueback printing",
      "UV printing",
      "Light boxes",
      "Directional and safety signage",
    ],
  },
  {
    slug: "apparel-and-merchandise",
    title: "Apparel & Merchandise",
    teaser: "T-shirts, tote bags, mugs, caps and promotional gifts.",
    previewImage: {
      src: "/gallery/WhatsApp%20Image%202026-11-10%20at%2009.34.23.jpeg",
      alt: "Blue polo shirt with a gold anniversary design",
    },
    metaTitle: "Apparel & Merchandise | Branded T-Shirts & Gifts in Kisumu",
    metaDescription:
      "CityView Printers produces branded T-shirts, caps, tote bags, mugs and promotional gifts in Kisumu.",
    intro:
      "Put your logo or artwork on clothing and merchandise for your team, event or promotion.",
    products: [
      "Branded T-shirts and workwear",
      "Direct-to-film (DTF) printing",
      "Caps and headwear",
      "Tote bags",
      "Mug printing and branded drinkware",
      "Notebooks and promotional gifts",
    ],
  },
  {
    slug: "custom-packaging",
    title: "Custom Packaging",
    teaser: "Custom boxes, printed bags, labels and packaging inserts.",
    previewImage: {
      src: "/images/cityview-print-showcase.webp",
      alt: "Red, white and navy printed boxes and a branded tote bag",
    },
    metaTitle: "Custom Packaging | Branded Boxes & Bags in Kisumu",
    metaDescription:
      "CityView Printers produces custom boxes, branded bags, labels and packaging inserts in Kisumu.",
    intro: "We make printed packaging to fit your products, with your artwork carried across boxes, bags and labels.",
    products: [
      "Custom boxes",
      "Branded paper and gift bags",
      "Product labels",
      "Tissue paper and inserts",
      "Mailer boxes",
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
