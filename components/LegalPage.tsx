import Link from "next/link";
import type { ReactNode } from "react";
import Nav from "./Nav";
import Footer from "./Footer";

export default function LegalPage({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="hero-aura px-[var(--gutter)] pb-24 pt-28 md:px-8 md:pt-36">
        <article className="legal card mx-auto max-w-3xl p-7 sm:p-10 md:p-12">
          {children}
          <p className="mt-12 border-t border-[var(--hairline)] pt-6">
            <Link href="/" className="!no-underline font-medium hover:underline">
              ← Zurück zur Startseite
            </Link>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
