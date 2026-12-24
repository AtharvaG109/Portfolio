import { createShareImage, shareImageSize } from "@/lib/share-image";
import { getProjectBySlug, projects, splitProjectTitle } from "@/lib/site-data";

export const dynamic = "force-static";
export const contentType = "image/png";
export const size = shareImageSize;

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug) ?? projects[0];
  const { name, descriptor } = splitProjectTitle(project.title);

  return createShareImage({
    title: name,
    copy: descriptor || project.category,
    planes: project.systemMap?.nodes.length ?? 0
  });
}
