import { test } from "node:test";
import assert from "node:assert/strict";
import { categoryArt, categoryLabel, DEPARTMENTS, SEED_PRODUCTS, withCustomCategories, type CustomCategory } from "./catalog.ts";
import { validateCategory } from "./categoryInput.ts";
import { toInput, validateProduct } from "./productInput.ts";

const sherwani: CustomCategory = { department: "men", slug: "sherwanis", label: "Sherwanis", group: "Eastern" };
const photo = { id: "0123456789abcdef", url: "/x.webp", width: 1600, height: 2000 };

test("admin categories are added after the built-in ones, which stay unchanged", () => {
  const depts = withCustomCategories([sherwani]);
  const men = depts.find((d) => d.slug === "men")!;
  const builtIn = DEPARTMENTS.find((d) => d.slug === "men")!;
  assert.deepEqual(men.categories.slice(0, builtIn.categories.length), builtIn.categories);
  assert.deepEqual(men.categories.at(-1), { slug: "sherwanis", label: "Sherwanis", group: "Eastern", image: undefined, custom: true });
  assert.equal(builtIn.categories.some((c) => c.slug === "sherwanis"), false, "the built-in list is not mutated");
  // A stored row can never replace a built-in category
  const clash = withCustomCategories([{ ...sherwani, slug: "kurta", label: "Other" }]).find((d) => d.slug === "men")!;
  assert.equal(clash.categories.filter((c) => c.slug === "kurta").length, 1);
  assert.equal(clash.categories.find((c) => c.slug === "kurta")!.label, "Kurtas");
});

test("a new category needs a department, a unique name and a menu column; the photo is optional", () => {
  const depts = withCustomCategories([sherwani]);
  const ok = validateCategory({ department: "women", label: "  Bridal   Wear ", group: "Eastern" }, depts);
  assert.deepEqual(ok, { ok: true, category: { department: "women", slug: "bridal-wear", label: "Bridal Wear", group: "Eastern" } });

  const withPhoto = validateCategory({ department: "women", label: "Bridal", group: "Eastern", image: photo }, depts);
  assert.ok(withPhoto.ok && withPhoto.category.image?.url === "/media/products/0123456789abcdef.webp");

  const bad = (input: Parameters<typeof validateCategory>[0]) => (validateCategory(input, depts) as { errors: object }).errors;
  assert.ok("department" in bad({ department: "gifts", label: "Hampers", group: "Eastern" }));
  assert.ok("department" in bad({ department: "pets", label: "Hampers", group: "Eastern" }));
  assert.ok("label" in bad({ department: "men", label: "K", group: "Eastern" }));
  assert.ok("label" in bad({ department: "men", label: "kurtas", group: "Eastern" }), "same name as a built-in");
  assert.ok("label" in bad({ department: "men", label: "Kurta", group: "Eastern" }), "same URL as a built-in");
  assert.ok("label" in bad({ department: "men", label: "Sherwanis", group: "Western" }), "same name as an added one");
  assert.ok("label" in bad({ department: "men", label: "!!!", group: "Eastern" }));
  assert.ok("group" in bad({ department: "men", label: "Cufflinks", group: "Gifts" }));
  assert.ok("image" in bad({ department: "men", label: "Cufflinks", group: "Accessories", image: { ...photo, id: "../../etc" } }));
});

test("editing keeps the URL, and built-in categories can't be edited", () => {
  const depts = withCustomCategories([sherwani]);
  const renamed = validateCategory({ department: "men", slug: "sherwanis", label: "Wedding Sherwanis", group: "Eastern" }, depts);
  assert.ok(renamed.ok && renamed.category.slug === "sherwanis" && renamed.category.label === "Wedding Sherwanis");
  const same = validateCategory({ department: "men", slug: "sherwanis", label: "Sherwanis", group: "Eastern", image: photo }, depts);
  assert.ok(same.ok, "saving its own name again is fine");
  const builtIn = validateCategory({ department: "men", slug: "kurta", label: "Kurtas", group: "Eastern" }, depts);
  assert.ok(!builtIn.ok && builtIn.errors.form);
});

test("products can be filed under an added category, and show its name", () => {
  const depts = withCustomCategories([sherwani]);
  const seed = SEED_PRODUCTS.find((p) => p.department === "men")!;
  const input = { ...toInput(seed), id: undefined, slug: "", name: "Gold Sherwani", category: "sherwanis", variants: toInput(seed).variants.map((v) => ({ ...v, sku: `${v.sku}-SH` })) };
  const v = validateProduct(input, [], undefined, "2026-12-14T00:00:00.000Z", "p-new", depts);
  assert.ok(v.ok, JSON.stringify(!v.ok && v.errors));
  assert.equal(v.product.group, "Eastern");
  assert.equal(categoryLabel(v.product, depts), "Sherwanis");
  // Without the added categories (the old behaviour) it is rejected
  assert.ok(!validateProduct(input, [], undefined, "2026-12-14T00:00:00.000Z", "p-new").ok);
});

test("categories without a photo get default artwork", () => {
  assert.equal(categoryArt({ slug: "kurta", group: "Eastern" }), "kurta");
  assert.equal(categoryArt({ slug: "frocks", group: "Eastern" }), "frock");
  assert.equal(categoryArt({ slug: "sherwanis", group: "Eastern" }), "kurta");
  assert.equal(categoryArt({ slug: "jeans", group: "Western" }), "shirt");
  assert.equal(categoryArt({ slug: "cufflinks", group: "Accessories" }), "shawl");
});

test("department tile photos are attached only to the departments that have one", () => {
  const depts = withCustomCategories([], { women: photo });
  assert.deepEqual(depts.find((d) => d.slug === "women")!.image, photo);
  assert.equal(depts.find((d) => d.slug === "men")!.image, undefined);
  assert.equal("image" in DEPARTMENTS.find((d) => d.slug === "women")!, false, "the built-in list is not mutated");
});
