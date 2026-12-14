"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState, useTransition } from "react";
import { CATEGORY_GROUPS, type Category, type Department } from "@/lib/catalog";
import type { CategoryErrors } from "@/lib/categoryInput";
import type { ProductImage } from "@/lib/types";
import { CategoryImage } from "@/components/CategoryImage";
import { DepartmentImage } from "@/components/DepartmentImage";
import { deleteCategoryAction, saveCategoryAction, setDepartmentImageAction } from "../../categories-actions";
import { PICKABLE, prepare } from "../products/PhotoManager";
import { Badge, Card } from "../ui";

type Group = (typeof CATEGORY_GROUPS)[number];

/** Uploads one photo the same way product photos are (resized to 4:5 and compressed on the server). */
async function uploadPhoto(file: File): Promise<ProductImage> {
  const fd = new FormData();
  fd.append("file", await prepare(file));
  const r = await fetch("/api/admin/uploads", { method: "POST", body: fd });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error ?? `Upload failed (${r.status}).`);
  return j.image as ProductImage;
}

export function CategoryManager({ departments, counts }: { departments: Department[]; counts: Record<string, number> }) {
  const [editing, setEditing] = useState<string | null>(null);
  return (
    <>
      <Card title="Department images">
        <p className="mb-4 text-[13px] text-muted">
          The pictures on the home page’s department tiles. Upload a photo to replace the default artwork, or switch back to the default at any time.
        </p>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {departments.map((d) => <DepartmentPhoto key={d.slug} department={d} />)}
        </div>
      </Card>

      <Card title="Add a category">
        <CategoryForm departments={departments} />
      </Card>

      {departments.map((d) => (
        <Card key={d.slug} title={d.label} flush>
          <ul className="divide-y divide-[var(--admin-line)]">
            {d.categories.map((c) => {
              const key = `${d.slug}/${c.slug}`;
              return (
                <li key={key} className="px-5 py-3">
                  {editing === key ? (
                    <CategoryForm departments={departments} existing={{ department: d.slug, category: c }} onDone={() => setEditing(null)} />
                  ) : (
                    <CategoryRow department={d} category={c} count={counts[key] ?? 0} onEdit={() => setEditing(key)} />
                  )}
                </li>
              );
            })}
          </ul>
        </Card>
      ))}
    </>
  );
}

function DepartmentPhoto({ department }: { department: Department }) {
  const router = useRouter();
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function save(next: () => Promise<ProductImage | null>) {
    setBusy(true);
    setError("");
    try {
      const res = await setDepartmentImageAction(department.slug, await next());
      if (!res.ok) setError(res.error);
      else router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <DepartmentImage department={department} sizes="200px" className="aspect-[4/5] w-full rounded" />
      <p className="mt-2 font-medium">{department.label}</p>
      <p className="text-[12px] text-muted">{busy ? "Saving…" : department.image ? "Own photo" : "Default image"}</p>
      <input
        type="file"
        id={`${id}-file`}
        accept={PICKABLE.join(",")}
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) save(() => uploadPhoto(file));
        }}
      />
      <div className="mt-2 flex flex-col gap-1">
        <label htmlFor={`${id}-file`} className={`btn btn-secondary w-full cursor-pointer text-center ${busy ? "pointer-events-none opacity-60" : ""}`}>{department.image ? "Change photo" : "Upload photo"}</label>
        {department.image && (
          <button type="button" className="text-[12px] text-muted hover:text-sale" disabled={busy} onClick={() => save(async () => null)}>Use default image</button>
        )}
      </div>
      {error && <p className="mt-1.5 text-[12px] text-sale" role="alert">{error}</p>}
    </div>
  );
}

function CategoryRow({ department, category, count, onEdit }: { department: Department; category: Category; count: number; onEdit: () => void }) {
  const router = useRouter();
  const [busy, start] = useTransition();
  const [error, setError] = useState("");
  function remove() {
    if (!confirm(`Delete the category “${category.label}” from ${department.label}?`)) return;
    setError("");
    start(async () => {
      const res = await deleteCategoryAction(department.slug, category.slug);
      if (!res.ok) setError(res.error);
      else router.refresh();
    });
  }
  return (
    <div className="flex flex-wrap items-center gap-4">
      <CategoryImage category={category} sizes="48px" className="h-15 w-12 shrink-0 rounded" />
      <div className="min-w-0 flex-1">
        <p className="font-medium">
          {category.label} {!category.custom && <Badge tone="muted">Built-in</Badge>}
        </p>
        <p className="text-[12px] text-muted">
          {category.group} · {count} product{count === 1 ? "" : "s"} · {category.image ? "Own photo" : "Default image"}
        </p>
        {error && <p className="mt-1 text-[12px] text-sale" role="alert">{error}</p>}
      </div>
      <a href={`/collections/${department.slug}?category=${category.slug}`} target="_blank" rel="noreferrer" className="text-[13px] text-muted hover:text-ink">View ↗</a>
      {category.custom && (
        <div className="flex gap-2">
          <button type="button" className="btn btn-secondary" onClick={onEdit} disabled={busy}>Edit</button>
          <button type="button" className="btn btn-danger" onClick={remove} disabled={busy || count > 0} title={count > 0 ? "Move its products to another category first" : undefined}>
            {busy ? "Deleting…" : "Delete"}
          </button>
        </div>
      )}
    </div>
  );
}

function CategoryForm({ departments, existing, onDone }: { departments: Department[]; existing?: { department: string; category: Category }; onDone?: () => void }) {
  const router = useRouter();
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [department, setDepartment] = useState(existing?.department ?? departments[0]?.slug ?? "");
  const [label, setLabel] = useState(existing?.category.label ?? "");
  const [group, setGroup] = useState<Group>((existing?.category.group as Group) ?? "Eastern");
  const [image, setImage] = useState<ProductImage | undefined>(existing?.category.image);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState<CategoryErrors>({});
  const [saved, setSaved] = useState("");
  const [saving, start] = useTransition();

  async function upload(file: File) {
    setUploading(true);
    setErrors((e) => ({ ...e, image: undefined }));
    try {
      setImage(await uploadPhoto(file));
    } catch (e) {
      setErrors((x) => ({ ...x, image: e instanceof Error ? e.message : "Upload failed." }));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaved("");
    start(async () => {
      const res = await saveCategoryAction({ department, label, group, image: image ?? null, ...(existing ? { slug: existing.category.slug } : {}) });
      if (!res.ok) return setErrors(res.errors);
      setErrors({});
      router.refresh();
      if (existing) return onDone?.();
      setSaved(`“${label.trim()}” added to ${departments.find((d) => d.slug === department)?.label}.`);
      setLabel("");
      setImage(undefined);
    });
  }

  const err = (k: keyof CategoryErrors) => errors[k] && <p className="mt-1.5 text-[12px] text-sale" role="alert">{errors[k]}</p>;
  return (
    <form onSubmit={submit} className="grid gap-5 md:grid-cols-[1fr_auto]">
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor={`${id}-dept`} className="label">Department *</label>
          <select id={`${id}-dept`} className="field" value={department} onChange={(e) => setDepartment(e.target.value)} disabled={!!existing}>
            {departments.map((d) => <option key={d.slug} value={d.slug}>{d.label}</option>)}
          </select>
          {err("department")}
        </div>
        <div>
          <label htmlFor={`${id}-name`} className="label">Name *</label>
          <input id={`${id}-name`} className="field" value={label} onChange={(e) => setLabel(e.target.value)} maxLength={40} placeholder="e.g. Sherwanis" required />
          {err("label")}
        </div>
        <div>
          <label htmlFor={`${id}-group`} className="label">Menu column *</label>
          <select id={`${id}-group`} className="field" value={group} onChange={(e) => setGroup(e.target.value as Group)}>
            {CATEGORY_GROUPS.map((g) => <option key={g} value={g}>{g === "Accessories" ? g : `${g} wear`}</option>)}
          </select>
          {err("group")}
        </div>
        <p className="text-[12px] text-muted sm:col-span-3">
          The photo is optional: without one, the category shows the store’s default artwork. Photos are cropped to the 4:5 portrait shape automatically.
        </p>
        {err("form")}
        <div className="flex flex-wrap items-center gap-2 sm:col-span-3">
          <button type="submit" className="btn btn-primary" disabled={saving || uploading}>
            {saving ? "Saving…" : existing ? "Save changes" : "Add category"}
          </button>
          {existing && <button type="button" className="btn btn-secondary" onClick={onDone} disabled={saving}>Cancel</button>}
          {saved && <p className="text-[13px] text-emerald-700" role="status">{saved}</p>}
        </div>
      </div>

      <div className="w-32">
        <p className="label">Photo (optional)</p>
        <CategoryImage category={{ slug: existing?.category.slug ?? "", label: label || "New category", group, image }} sizes="128px" className="aspect-[4/5] w-full rounded" />
        <p className="mt-1 text-center text-[11px] text-muted">{uploading ? "Uploading…" : image ? "Own photo" : "Default image"}</p>
        <input ref={fileRef} type="file" accept={PICKABLE.join(",")} className="sr-only" id={`${id}-file`} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        <div className="mt-1 flex flex-col gap-1">
          <label htmlFor={`${id}-file`} className={`btn btn-secondary w-full cursor-pointer text-center ${uploading ? "pointer-events-none opacity-60" : ""}`}>{image ? "Change" : "Upload"}</label>
          {image && <button type="button" className="text-[12px] text-muted hover:text-sale" onClick={() => setImage(undefined)}>Use default image</button>}
        </div>
        {err("image")}
      </div>
    </form>
  );
}
