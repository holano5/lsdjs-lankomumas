"use client";

import { useActionState, useEffect, useRef } from "react";
import { addMemberAction, type MemberFormState } from "@/lib/actions/members";

const initialState: MemberFormState = { error: null };

export default function AddMemberForm() {
  const [state, formAction, pending] = useActionState(addMemberAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!pending && !state.error) {
      formRef.current?.reset();
    }
  }, [pending, state.error]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-wrap items-start gap-2">
      <div className="flex-1 min-w-[200px]">
        <input
          name="name"
          placeholder="Naujo nario vardas"
          required
          className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
        />
        {state.error ? <p className="mt-1 text-sm text-red-600">{state.error}</p> : null}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:opacity-60"
      >
        {pending ? "Pridedama..." : "Pridėti narį"}
      </button>
    </form>
  );
}
