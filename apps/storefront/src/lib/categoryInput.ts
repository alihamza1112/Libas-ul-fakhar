import { CATEGORY_GROUPS, GIFTS, slugify, type CustomCategory, type Department } from "./catalog.ts";
import { IMAGE_ID, imageUrl } from "./productImages.ts";
import type { DepartmentSlug, ProductImage } from "./types";

/** What the admin's category form sends. `slug` is set when editing an existing category. */
export interface CategoryInput {
  department: string;
  label: string;
  group: string;
  slug?: string;
  image?: ProductImage | null;
}

export type CategoryErrors = Partial<Record<"department" | "label" | "group" | "image" | "form", string>>;

export type CategoryResult = { ok: true; category: CustomCategory } | { ok: false; errors: CategoryErrors };

/**
 * Checks a new or edited admin category against the current departments
 * (built-in categories plus the admin's own). A category's URL (slug) comes
 * from its name when created and never changes, so links and products that
 * use it keep working when it is renamed.
 */
export function validateCategory(input: CategoryInput, departments: Department[]): CategoryResult {
  const e: CategoryErrors = {};
  const dept = departments.find((d) => d.slug === input.department);
  if (!dept || dept.slug === GIFTS) e.department = "Choose a department.";

  const label = (input.label ?? "").trim().replace(/\s+/g, " ");
  if (label.length < 2 || label.length > 40) e.label = "Name must be 2–40 characters.";

  if (!CATEGORY_GROUPS.includes(input.group as CustomCategory["group"])) e.group = "Choose Eastern, Western or Accessories.";

  const image = input.image ?? undefined;
  if (image && (!IMAGE_ID.test(image.id) || !(image.width > 0) || !(image.height > 0))) e.image = "This photo is not valid. Please upload it again.";

  const editing = input.slug !== undefined;
  const current = editing ? dept?.categories.find((c) => c.slug === input.slug) : undefined;
  if (editing && dept && !current?.custom) e.form = "This category can’t be edited here.";

  const slug = editing ? input.slug! : slugify(label);
  if (dept && !e.label && !e.form) {
    if (!slug) e.label = "Use letters or numbers in the name.";
    else if (!editing && dept.categories.some((c) => c.slug === slug)) e.label = `${dept.label} already has a category with this name.`;
    else if (dept.categories.some((c) => c.slug !== slug && c.label.toLowerCase() === label.toLowerCase())) e.label = `${dept.label} already has a category with this name.`;
  }

  if (Object.keys(e).length) return { ok: false, errors: e };
  return {
    ok: true,
    category: {
      department: dept!.slug as DepartmentSlug,
      slug,
      label,
      group: input.group as CustomCategory["group"],
      ...(image ? { image: { id: image.id, url: imageUrl(image.id), width: image.width, height: image.height } } : {}),
    },
  };
}
