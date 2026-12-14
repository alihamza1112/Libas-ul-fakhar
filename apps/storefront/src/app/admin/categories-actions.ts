"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/server/adminAuth";
import { CATALOG_TAG } from "@/lib/server/catalog";
import { deleteCategory, saveCategory, setDepartmentImage } from "@/lib/server/store";
import type { CategoryErrors, CategoryInput } from "@/lib/categoryInput";
import type { ProductImage } from "@/lib/types";

function categoriesChanged() {
  updateTag(CATALOG_TAG); // menus and collection pages pick it up on the next request
  revalidatePath("/admin/categories");
  revalidatePath("/admin/products");
}

export async function saveCategoryAction(input: CategoryInput): Promise<{ ok: true } | { ok: false; errors: CategoryErrors }> {
  await requireAdmin();
  const res = await saveCategory(input, "admin");
  if (!res.ok) return res;
  categoriesChanged();
  return { ok: true };
}

export async function deleteCategoryAction(department: string, slug: string): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  const res = await deleteCategory(department, slug, "admin");
  if (res.ok) categoriesChanged();
  return res;
}

export async function setDepartmentImageAction(department: string, image: ProductImage | null): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  const res = await setDepartmentImage(department, image, "admin");
  if (res.ok) categoriesChanged();
  return res;
}
