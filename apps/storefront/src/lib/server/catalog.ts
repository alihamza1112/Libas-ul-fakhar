import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { materialize } from "../productPricing";
import { resolveBundles } from "../bundles";
import type { Department } from "../catalog";
import type { Product } from "../types";
import { readDepartments, readProducts } from "./store";

export const CATALOG_TAG = "catalog";

/**
 * Active products as the storefront sees them, priced for "now".
 * Cached and tagged: admin edits call updateTag(CATALOG_TAG) so they show at once;
 * the "minutes" profile re-derives prices about every minute, so scheduled sales
 * start and end on their own (BRD: changes live within 1 minute).
 */
export async function getCatalog(): Promise<Product[]> {
  "use cache";
  cacheTag(CATALOG_TAG);
  cacheLife("minutes");
  const now = Date.now();
  return resolveBundles((await readProducts()).filter((p) => p.status === "active").map((p) => materialize(p, now)));
}

/** Departments and their categories (built-in plus the admin's), cached with the catalogue. */
export async function getDepartments(): Promise<Department[]> {
  "use cache";
  cacheTag(CATALOG_TAG);
  cacheLife("minutes");
  return readDepartments();
}

export async function getCatalogProduct(slug: string): Promise<Product | undefined> {
  return (await getCatalog()).find((p) => p.slug === slug);
}
