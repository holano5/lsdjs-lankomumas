"use client";

import { useState, useTransition } from "react";
import { deleteCategoryAction, updateCategoryAction } from "@/lib/actions/categories";
import type { Category } from "@/lib/types";

export default function CategoryRow({ category }: { category: Category }) {
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, startSaveTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();
  const [deleteError, setDeleteError] = useState<string | null>(null);

  function handleSave(formData: FormData) {
    setError(null);
    startSaveTransition(async () => {
      const result = await updateCategoryAction({ error: null }, formData);
      if (result.error) setError(result.error);
      else setEditing(false);
    });
  }

  if (editing) {
    return (
      <form action={handleSave} className="flex flex-wrap items-center gap-2 py-2">
        <input type="hidden" name="id" value={category.id} />
        <input
          name="name"
          defaultValue={category.name}
          required
          autoFocus
          className="flex-1 min-w-[160px] rounded-md border border-neutral-300 px-3 py-1.5 text-sm focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
        />
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
        >
          Išsaugoti
        </button>
        <button
          type="button"
          onClick={() => {
            setEditing(false);
            setError(null);
          }}
          className="rounded-md px-3 py-1.5 text-sm text-neutral-500 hover:bg-neutral-100"
        >
          Atšaukti
        </button>
        {error ? <p className="w-full text-sm text-red-600">{error}</p> : null}
      </form>
    );
  }

  return (
    <div className="py-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-neutral-900">{category.name}</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="rounded-md px-2 py-1 text-sm text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800"
          >
            Redaguoti
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => {
              setDeleteError(null);
              if (window.confirm(`Ar tikrai norite ištrinti kategoriją „${category.name}“?`)) {
                startDeleteTransition(async () => {
                  const result = await deleteCategoryAction(category.id);
                  if (result.error) setDeleteError(result.error);
                });
              }
            }}
            className="rounded-md px-2 py-1 text-sm text-red-500 hover:bg-red-50 disabled:opacity-60"
          >
            Trinti
          </button>
        </div>
      </div>
      {deleteError ? <p className="mt-1 text-sm text-red-600">{deleteError}</p> : null}
    </div>
  );
}
