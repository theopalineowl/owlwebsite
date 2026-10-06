import Link from "next/link";
import Image from "next/image";
import type { SiteSettings } from "@/lib/sanity/types";
import { NavTabs } from "@/components/layout/NavTabs";
import { MobileNav } from "@/components/layout/MobileNav";

const defaultNavLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "The Journey", href: "/courses" },
  { label: "Shop", href: "/shop" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  { label: "Book Reviews", href: "/book-reviews" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ settings }: { settings?: SiteSettings | null }) {
  const links = settings?.navLinks?.length
    ? settings.navLinks.filter((l) => l.label && l.href)
    : defaultNavLinks;

  const navLinks = links.map((l) => ({
    label: l.label!,
    href: l.href!,
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111b28]/95 backdrop-blur-xl">
      <nav aria-label="Main navigation" className="flex items-center justify-between gap-4 py-3 px-4 md:px-8 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="inline-flex rounded-full bg-[#f5f0e6] p-0.5 ring-2 ring-[var(--bg-parchment)]/30">
            <Image
              src="/images/logo.png"
              alt="The Opaline Owl"
              width={40}
              height={40}
              className="rounded-full"
            />
          </span>
          <span className="font-[var(--font-display)] text-base font-medium text-[var(--bg-parchment)] inline">
            {settings?.siteTitle || "The Opaline Owl"}
          </span>
        </Link>
        <div className="hidden xl:flex flex-1 justify-end min-w-0">
          <NavTabs links={navLinks} />
        </div>
        <MobileNav links={navLinks} />
      </nav>
    </header>
  );
}
