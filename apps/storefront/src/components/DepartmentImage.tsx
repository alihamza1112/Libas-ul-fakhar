import Image from "next/image";
import type { Department } from "@/lib/catalog";
import type { Garment } from "@/lib/types";
import { ProductArt } from "./ProductArt";

/** Default artwork for each department's home page tile. */
const TILE_ART: Record<string, { garment: Garment; hex: string }> = {
  men: { garment: "kurta", hex: "#F3EBDD" },
  women: { garment: "kameez", hex: "#C99A92" },
  boys: { garment: "kurta", hex: "#9DB8CF" },
  girls: { garment: "frock", hex: "#B7A3C4" },
  gifts: { garment: "giftbox", hex: "#D8C3A5" },
};

/** A department's tile picture: the admin's photo, or (by default) its brand artwork. `className` sizes the box. */
export function DepartmentImage({ department, sizes, className = "", preload = false }: { department: Pick<Department, "slug" | "label" | "image">; sizes: string; className?: string; preload?: boolean }) {
  const art = TILE_ART[department.slug] ?? TILE_ART.men;
  return (
    <div className={`relative overflow-hidden bg-cream ${className}`}>
      {department.image ? (
        <Image src={department.image.url} alt={`${department.label} collection`} fill sizes={sizes} preload={preload} className="object-cover" />
      ) : (
        <ProductArt garment={art.garment} hex={art.hex} className="h-full w-full" title={`${department.label} collection`} />
      )}
    </div>
  );
}
