import Image from "next/image";

import { withBasePath } from "@/lib/site-data";

// Decorative: the product name always sits beside it.
export function ProductIcon({ product, size }) {
  return (
    <Image
      src={withBasePath(product.icon)}
      alt=""
      width={size}
      height={size}
      className="product-icon"
    />
  );
}
