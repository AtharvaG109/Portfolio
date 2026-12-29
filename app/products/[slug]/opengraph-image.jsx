import { getProductBySlug, products } from "@/lib/products";
import { createShareImage, shareImageSize } from "@/lib/share-image";

export const dynamic = "force-static";
export const contentType = "image/png";
export const size = shareImageSize;

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug) ?? products[0];

  return createShareImage({ title: product.name, copy: product.line });
}
