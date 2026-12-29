import Image from "next/image";

import { withBasePath } from "@/lib/site-data";

export function ProjectShot({ shot, sizes, priority = false }) {
  return (
    <Image
      src={withBasePath(shot.src)}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      sizes={sizes}
      priority={priority}
    />
  );
}
