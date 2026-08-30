"use client";

import { useState, useTransition } from "react";
import { deleteEventAction, updateEventAction } from "@/lib/actions/events";
import type { Category, EventWithCategory } from "@/lib/types";

function formatDate(dateStr: string) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("lt-LT", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function EventHeader({
  event,
  categories,
}: {
  event: EventWithCategory;
  categories: Category[];
}) {
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, startSaveTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();

  function handleSave(formData: FormData) {
    setError(null);
    startSaveTransition(async () => {
      const result = await updateEventAction({ error: null }, formData);
      if (result.error) setError(result.error);
      else setEditing(false);
    });
  }

  if (editing) {
    return (
      <form action={handleSave} className="space-y-3 rounded-lg border border-red-200 bg-red-50/40 p-4">
        <input type="hidden" name="id" value={event.id} />
        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-600">Pavadinimas</label>
          <input
            name="name"
            defaultValue={event.name}
            required
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-600">Data</label>
          <input
            type="date"
            name="date"
            defaultValue={event.date}
            required
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-600">Kategorija</label>
          <select
            name="category_id"
            defaultValue={event.category_id}
            required
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isSaving}
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
          >
            Išsaugoti
          </button>
          <button
            type="button"
            onClick={() => {
              setEditing(false);
              setError(null);
            }}
            className="rounded-md px-4 py-2 text-sm text-neutral-500 hover:bg-neutral-100"
          >
            Atšaukti
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-xl font-bold text-neutral-900">{event.name}</h1>
        <p className="mt-1 text-sm text-neutral-500">
          {formatDate(event.date)} · {event.category?.name ?? "Be kategorijos"}
        </p>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="rounded-md px-3 py-1.5 text-sm text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800"
        >
          Redaguoti
        </button>
        <button
          type="button"
          disabled={isDeleting}
          onClick={() => {
            if (window.confirm(`Ar tikrai norite ištrinti įvykį „${event.name}“? Bus ištrinti ir visi lankomumo įrašai.`)) {
              startDeleteTransition(async () => {
                await deleteEventAction(event.id);
              });
            }
          }}
          className="rounded-md px-3 py-1.5 text-sm text-red-500 hover:bg-red-50 disabled:opacity-60"
        >
          Trinti įvykį
        </button>
      </div>
    </div>
  );
}
