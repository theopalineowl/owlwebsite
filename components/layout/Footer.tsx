import Link from "next/link";
import type { SiteSettings } from "@/lib/sanity/types";
import { MailerLiteFooterForm } from "@/components/mailerlite/MailerLiteFooterForm";

export function Footer({ settings }: { settings?: SiteSettings | null }) {
  const configuredLinks = settings?.navLinks?.filter((l) => l.label && l.href);
  const links = configuredLinks?.length ? configuredLinks : [
    { label: "About Jenny", href: "/about" },
    { label: "The Journey", href: "/courses" },
    { label: "Free resources", href: "/resources" },
    { label: "Contact", href: "/contact" },
  ];
  const social = settings?.socialLinks?.filter((l) => l.label && l.url) ?? [];

  return (
    <footer className="flex flex-col">
      <MailerLiteFooterForm />
      <div className="border-t border-[var(--text-muted)]/10 bg-[var(--bg-parchment)] py-12 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-[var(--text-muted)] text-center md:text-left">
            {settings?.footerText || "© The Opaline Owl. Grounded spiritual education."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href!}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                {link.label}
              </Link>
            ))}
            {social.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label}, opens in a new tab`}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--accent-gold)]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
