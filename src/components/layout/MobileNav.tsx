"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { MenuIcon } from "@/components/ui/icons";
import type { NavItem } from "@/lib/nav";

/** Disclosure menu for small screens. Closes on Escape and on navigation. */
export function MobileNav({
  nav,
  cta,
  extra,
  menuLabel = "Menu",
  navLabel = "Main",
}: {
  nav: NavItem[];
  /** The book or quote link, last in the menu. */
  cta: NavItem;
  /** A link after the menu, such as the other language's pages. */
  extra?: ReactNode;
  menuLabel?: string;
  navLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState<string | null>(null);
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Close the menu when the route changes (the layout stays mounted).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-white/70 px-3 font-semibold text-white hover:border-sky hover:text-sky"
      >
        <MenuIcon open={open} className="size-5" />
        <span>{menuLabel}</span>
      </button>
      <nav
        id={id}
        aria-label={navLabel}
        hidden={!open}
        className="absolute inset-x-0 top-full border-t border-white/10 bg-navy shadow-xl"
      >
        <ul className="mx-auto grid max-w-6xl gap-1 px-4 py-3 sm:px-6">
          {[...nav, cta].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-lg font-semibold text-white no-underline hover:bg-navy-soft hover:text-sky"
              >
                {item.label}
              </Link>
            </li>
          ))}
          {extra ? <li>{extra}</li> : null}
        </ul>
      </nav>
    </div>
  );
}
