import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/layout-primitives";
import site from "@/components/site.module.css";
import { galleryPhotos } from "@/content/gallery";
import { getService, services } from "@/content/services";
import styles from "../editorial.module.css";

const categories = [{ slug: undefined, title: "All" }, ...services];
const photosPerPage = 10;

function getGallery({ category: filter, page }: Awaited<PageProps<"/gallery">["searchParams"]>) {
  const category = typeof filter === "string" ? getService(filter) : undefined;
  const photos = category
    ? galleryPhotos.filter((photo) => photo.category === category.slug)
    : galleryPhotos;
  const pageCount = Math.max(1, Math.ceil(photos.length / photosPerPage));
  const requestedPage = typeof page === "string" && /^[1-9]\d*$/.test(page) ? Number(page) : 1;
  const currentPage = Math.min(requestedPage, pageCount);

  return { category, photos, pageCount, currentPage };
}

function galleryHref(slug?: string, page = 1) {
  const params = new URLSearchParams();
  if (slug) params.set("category", slug);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/gallery?${query}` : "/gallery";
}

export async function generateMetadata({ searchParams }: PageProps<"/gallery">): Promise<Metadata> {
  const { category, currentPage } = getGallery(await searchParams);
  return {
    title: category ? `${category.title} Gallery` : "Gallery",
    description:
      "See CityView Printers' commercial printing, signage, branded merchandise and packaging work in Kisumu.",
    alternates: { canonical: galleryHref(category?.slug, currentPage) },
  };
}

export default async function GalleryPage({ searchParams }: PageProps<"/gallery">) {
  const { category, photos, pageCount, currentPage } = getGallery(await searchParams);
  const start = (currentPage - 1) * photosPerPage;
  const visiblePhotos = photos.slice(start, start + photosPerPage);
  const photoCount = `${photos.length} ${photos.length === 1 ? "photo" : "photos"}`;

  return (
    <>
      <PageIntro id="gallery-title" title="Gallery">
        <p>Browse our printing, signage, merchandise and packaging work.</p>
      </PageIntro>
      <section className={site.pageLead} aria-labelledby="gallery-title">
        <nav className={styles.galleryFilters} aria-label="Filter photos by service">
          {categories.map(({ slug, title }) => (
            <Link
              key={slug ?? "all"}
              href={galleryHref(slug)}
              aria-current={slug === category?.slug ? "page" : undefined}
              scroll={false}
            >
              {title}
            </Link>
          ))}
        </nav>
        <p id="gallery-photos" tabIndex={-1} className={styles.galleryCount} aria-live="polite">
          {photos.length === 0
            ? "Photos for this service are coming soon."
            : pageCount > 1
              ? `Showing ${start + 1}–${start + visiblePhotos.length} of ${photoCount}`
              : photoCount}
        </p>
        {photos.length > 0 && (
          <ul aria-label={category ? `${category.title} photos` : "All project photos"} role="list" className={`site-grid ${styles.photoGrid}`}>
            {visiblePhotos.map(({ file, alt, width, height }, index) => (
              <li key={file}>
                <Image
                  src={`/gallery/${encodeURIComponent(file)}`}
                  alt={alt}
                  width={width}
                  height={height}
                  quality={80}
                  sizes={index % 5 < 2 ? "46vw" : "(max-width: 760px) 46vw, 30vw"}
                  className={styles.galleryImage}
                />
              </li>
            ))}
          </ul>
        )}
        {pageCount > 1 && (
          <nav className={styles.galleryPagination} aria-label="Gallery pagination">
            {currentPage > 1 && (
              <Link href={`${galleryHref(category?.slug, currentPage - 1)}#gallery-photos`}>
                Previous
              </Link>
            )}
            {Array.from({ length: pageCount }, (_, index) => {
              const page = index + 1;
              return page === currentPage ? (
                <span key={page} aria-label={`Page ${page}`} aria-current="page">{page}</span>
              ) : (
                <Link
                  key={page}
                  href={`${galleryHref(category?.slug, page)}#gallery-photos`}
                  aria-label={`Page ${page}`}
                >
                  {page}
                </Link>
              );
            })}
            {currentPage < pageCount && (
              <Link href={`${galleryHref(category?.slug, currentPage + 1)}#gallery-photos`}>
                Next
              </Link>
            )}
          </nav>
        )}
      </section>
    </>
  );
}
