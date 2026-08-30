"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "../login/actions";

const links = [
  { href: "/kalendorius", label: "Kalendorius" },
  { href: "/nariai", label: "Nariai" },
  { href: "/kategorijos", label: "Kategorijos" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-red-100 bg-white">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <span className="text-lg font-bold text-red-600">Lankomumas</span>
        <nav className="flex items-center gap-1">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-red-600 text-white"
                    : "text-neutral-600 hover:bg-red-50 hover:text-red-600"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <form action={logoutAction}>
            <button
              type="submit"
              className="ml-2 rounded-md px-3 py-1.5 text-sm font-medium text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-800"
            >
              Atsijungti
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}
