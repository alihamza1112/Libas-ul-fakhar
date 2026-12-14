import Image from "next/image";
import { categoryArt, type Category } from "@/lib/catalog";
import { ProductArt } from "./ProductArt";

/** Soft brand colours for the default artwork, so neighbouring tiles differ. */
const ART_HEX: Record<Category["group"], string> = {
  Eastern: "#F3EBDD",
  Western: "#9DB8CF",
  Accessories: "#C99A92",
  Gifts: "#D8C3A5",
};

/**
 * A category's picture: the photo the admin uploaded, or (by default) the
 * brand artwork for its kind of garment. `className` sizes the box.
 */
export function CategoryImage({ category, sizes, className = "" }: { category: Pick<Category, "slug" | "label" | "group" | "image">; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-cream ${className}`}>
      {category.image ? (
        <Image src={category.image.url} alt={category.label} fill sizes={sizes} className="object-cover" />
      ) : (
        <ProductArt garment={categoryArt(category)} hex={ART_HEX[category.group]} className="h-full w-full" title={category.label} />
      )}
    </div>
  );
}
