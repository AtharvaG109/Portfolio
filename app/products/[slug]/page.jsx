import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductIcon } from "@/components/product-icon";
import { ProductShot } from "@/components/product-shot";
import { ProjectTitle } from "@/components/project-title";
import { PointGrid } from "@/components/section";
import { StructuredData } from "@/components/structured-data";
import { getProductBySlug, products } from "@/lib/products";
import { buildAbsoluteUrl, createBreadcrumbSchema, siteConfig } from "@/lib/site-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description: product.line,
    alternates: {
      canonical: `/products/${product.slug}/`
    },
    openGraph: {
      title: product.name,
      description: product.line,
      url: buildAbsoluteUrl(`/products/${product.slug}/`),
      type: "website",
      images: [buildAbsoluteUrl(`/products/${product.slug}/opengraph-image`)]
    }
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const productSchema = [
    createBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products/" },
      { name: product.name, path: `/products/${product.slug}/` }
    ]),
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: product.name,
      description: product.line,
      operatingSystem: product.operatingSystem,
      applicationCategory: product.category,
      image: buildAbsoluteUrl(product.icon),
      url: buildAbsoluteUrl(`/products/${product.slug}/`),
      author: {
        "@type": "Person",
        name: siteConfig.name,
        sameAs: siteConfig.sameAs
      }
    }
  ];

  return (
    <main id="main-content" tabIndex="-1">
      <StructuredData data={productSchema} />

      <header className="wrap case-head product-head">
        <Link href="/products/" className="back">
          All products
        </Link>
        <ProductIcon product={product} size={112} />
        <ProjectTitle slug={product.slug} as="h1">
          {product.name}
        </ProjectTitle>
        <p className="case-kind">{product.tagline}</p>
        <p className="page-lead">{product.intro}</p>
        <p className="product-when">{product.availability}</p>
      </header>

      {product.screenshots.length ? (
        <section className="wrap product-shots" aria-label="Screenshots">
          {product.screenshots.map((shot, index) => (
            <figure key={shot.src} className={`product-shot product-shot-${product.shape}`}>
              <div>
                <ProductShot
                  shot={shot}
                  sizes="(max-width: 760px) 90vw, 1100px"
                  priority={index === 0}
                />
              </div>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </section>
      ) : null}

      <section
        className={product.screenshots.length ? "wrap block" : "wrap"}
        aria-labelledby="features-title"
      >
        <div className="block-head">
          <h2 id="features-title" className="title">
            What it does for you.
          </h2>
        </div>
        <PointGrid items={product.features} />
        <p className="page-note">{product.note}</p>
      </section>

      <section className="wrap closing">
        <h2 className="title">Want to know when it&apos;s out?</h2>
        <Link href="/contact/" className="btn">
          Get in touch
        </Link>
      </section>
    </main>
  );
}
