"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = { label: string; href: string };

export function NavTabs({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex flex-wrap items-center justify-end gap-1">
      {links.map((link) => {
        const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(`${link.href}/`));
        return (
          <li key={link.href}>
            <Link href={link.href} aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-3 py-2 text-[13px] transition-colors whitespace-nowrap ${active ? "bg-white/10 text-[#c4b5ed]" : "text-slate-200 hover:bg-white/5 hover:text-white"}`}>
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
