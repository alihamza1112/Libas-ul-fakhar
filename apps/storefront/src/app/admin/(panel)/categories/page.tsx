import { GIFTS } from "@/lib/catalog";
import { adminDepartments, categoryProductCounts } from "@/lib/server/store";
import { PageHeader } from "../ui";
import { CategoryManager } from "./CategoryManager";

export default async function CategoriesPage() {
  const [departments, counts] = await Promise.all([adminDepartments(), categoryProductCounts()]);
  const clothing = departments.filter((d) => d.slug !== GIFTS);
  const custom = clothing.reduce((n, d) => n + d.categories.filter((c) => c.custom).length, 0);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Departments & categories"
        description={`${clothing.reduce((n, d) => n + d.categories.length, 0)} categories · ${custom} added by you`}
      />
      <CategoryManager departments={clothing} counts={Object.fromEntries(counts)} />
    </div>
  );
}
