import { getContentBySlug, getSortedContent } from "@/lib/content";
import { createShareImage, shareImageSize } from "@/lib/share-image";

export const dynamic = "force-static";
export const contentType = "image/png";
export const size = shareImageSize;

export async function generateStaticParams() {
  return getSortedContent("blog").map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const post = getContentBySlug("blog", slug);

  return createShareImage({ title: post.title, copy: post.excerpt });
}
