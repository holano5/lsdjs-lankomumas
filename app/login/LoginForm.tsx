"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "./actions";

const initialState: LoginState = { error: null };

export default function LoginForm({ from }: { from: string }) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="w-full max-w-sm space-y-4">
      <input type="hidden" name="from" value={from} />
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium text-neutral-700">
          Slaptažodis
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          className="w-full rounded-md border border-neutral-300 px-3 py-2 text-base focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
        />
      </div>

      {state.error ? (
        <p className="text-sm font-medium text-red-600">{state.error}</p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-red-600 px-4 py-2 font-medium text-white transition hover:bg-red-700 disabled:opacity-60"
      >
        {pending ? "Jungiamasi..." : "Prisijungti"}
      </button>
    </form>
  );
}
