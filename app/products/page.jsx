import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { ProductIcon } from "@/components/product-icon";
import { ProductShot } from "@/components/product-shot";
import { ProjectTitle } from "@/components/project-title";
import { StructuredData } from "@/components/structured-data";
import { products } from "@/lib/products";
import { buildAbsoluteUrl, createBreadcrumbSchema, withBasePath } from "@/lib/site-data";

const description =
  "Apps designed and built by Atharva Gham: Prosthoplan for dentists, FocusForge and SpectreFS for Mac.";

export const metadata = {
  title: "Products",
  description,
  alternates: {
    canonical: "/products/"
  }
};

const productsSchema = [
  createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products/" }
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Atharva Gham Products",
    url: buildAbsoluteUrl("/products/"),
    description
  }
];

function ProductPicture({ product }) {
  const shot = product.screenshots[0];

  return (
    <div className={`product-picture product-picture-${product.shape}`}>
      {shot ? (
        <ProductShot shot={shot} sizes="(max-width: 760px) 90vw, 640px" />
      ) : (
        <img src={withBasePath(product.icon)} alt="" width={224} height={224} loading="lazy" />
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <main id="main-content" tabIndex="-1">
      <StructuredData data={productsSchema} />
      <PageHero title="Products." copy="Apps I designed and built, now on their way to release." />

      <div className="wrap product-list">
        {products.map((product) => (
          <article key={product.slug} className="tile product-tile">
            <div className="product-copy">
              {product.screenshots.length ? <ProductIcon product={product} size={64} /> : null}
              <ProjectTitle slug={product.slug} as="h2">
                {product.name}
              </ProjectTitle>
              <p>{product.line}</p>
              <p className="product-when">{product.availability}</p>
              <Link
                href={`/products/${product.slug}/`}
                className="more"
                aria-label={`Learn more about ${product.name}`}
              >
                Learn more
              </Link>
            </div>
            <ProductPicture product={product} />
          </article>
        ))}
      </div>
    </main>
  );
}
