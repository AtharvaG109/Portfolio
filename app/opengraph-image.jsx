import { createShareImage, shareImageSize } from "@/lib/share-image";
import { hero } from "@/lib/site-data";

export const dynamic = "force-static";
export const alt = "Atharva Gham, software security engineer";
export const contentType = "image/png";
export const size = shareImageSize;

export default function Image() {
  return createShareImage({ title: hero.headline, copy: hero.summary, planes: 4 });
}
