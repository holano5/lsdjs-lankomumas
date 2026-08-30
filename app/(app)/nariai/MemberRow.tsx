"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { deleteMemberAction, updateMemberAction } from "@/lib/actions/members";
import type { Member } from "@/lib/types";

export default function MemberRow({ member }: { member: Member }) {
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, startSaveTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();

  function handleSave(formData: FormData) {
    setError(null);
    startSaveTransition(async () => {
      const result = await updateMemberAction({ error: null }, formData);
      if (result.error) setError(result.error);
      else setEditing(false);
    });
  }

  if (editing) {
    return (
      <form action={handleSave} className="flex flex-wrap items-center gap-2 py-2">
        <input type="hidden" name="id" value={member.id} />
        <input
          name="name"
          defaultValue={member.name}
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
    <div className="flex items-center justify-between gap-2 py-2">
      <Link href={`/nariai/${member.id}`} className="text-neutral-900 hover:text-red-600 hover:underline">
        {member.name}
      </Link>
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
            if (window.confirm(`Ar tikrai norite ištrinti narį „${member.name}“? Bus ištrinta ir visa jo lankomumo istorija.`)) {
              startDeleteTransition(async () => {
                await deleteMemberAction(member.id);
              });
            }
          }}
          className="rounded-md px-2 py-1 text-sm text-red-500 hover:bg-red-50 disabled:opacity-60"
        >
          Trinti
        </button>
      </div>
    </div>
  );
}
