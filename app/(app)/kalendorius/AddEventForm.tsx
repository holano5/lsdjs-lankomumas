"use client";

import { useActionState, useEffect } from "react";
import { addEventAction, type EventFormState } from "@/lib/actions/events";
import type { Category } from "@/lib/types";

const initialState: EventFormState = { error: null };

export default function AddEventForm({
  date,
  categories,
  onSuccess,
  onCancel,
}: {
  date: string;
  categories: Category[];
  onSuccess: () => void;
  onCancel: () => void;
}) {
  const [state, formAction, pending] = useActionState(addEventAction, initialState);

  useEffect(() => {
    if (!pending && !state.error && state !== initialState) {
      onSuccess();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, state]);

  return (
    <form action={formAction} className="space-y-3 rounded-lg border border-red-200 bg-red-50/40 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-neutral-800">Naujas įvykis</h3>
        <button type="button" onClick={onCancel} className="text-sm text-neutral-500 hover:text-neutral-800">
          Uždaryti
        </button>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-neutral-600">Pavadinimas</label>
        <input
          name="name"
          required
          autoFocus
          className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-neutral-600">Data</label>
        <input
          type="date"
          name="date"
          defaultValue={date}
          required
          className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-neutral-600">Kategorija</label>
        {categories.length === 0 ? (
          <p className="text-sm text-neutral-500">
            Pirmiausia sukurkite bent vieną kategoriją skiltyje „Kategorijos“.
          </p>
        ) : (
          <select
            name="category_id"
            required
            defaultValue=""
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
          >
            <option value="" disabled>
              Pasirinkite kategoriją
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}

      <button
        type="submit"
        disabled={pending || categories.length === 0}
        className="w-full rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:opacity-60"
      >
        {pending ? "Kuriama..." : "Sukurti įvykį"}
      </button>
    </form>
  );
}
