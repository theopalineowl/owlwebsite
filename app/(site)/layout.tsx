import { client } from "@/lib/sanity/client";
import { siteSettingsQuery } from "@/lib/sanity/queries";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/consent/CookieBanner";
import "@/components/mailerlite/mailerlite-join-form.css";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let settings = null;
  try {
    settings = await client.fetch(siteSettingsQuery);
  } catch {
    // No env or Sanity not configured
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar settings={settings} />
      <main id="main-content" tabIndex={-1} className="min-h-screen">{children}</main>
      <Footer settings={settings} />
      <CookieBanner />
    </>
  );
}
